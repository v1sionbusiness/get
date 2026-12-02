"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap, Marker } from "leaflet";
import { DEMO_DELIVERY_MS, STAGES, type Order } from "@/lib/order";

interface LatLng {
  lat: number;
  lng: number;
}

/** Deterministic, gently curved route so the demo looks like streets, not a laser. */
function buildRoute(origin: LatLng, dest: LatLng): LatLng[] {
  const points: LatLng[] = [];
  const steps = 6;
  const dLat = dest.lat - origin.lat;
  const dLng = dest.lng - origin.lng;
  const dist = Math.hypot(dLat, dLng) || 0.01;
  const amp = Math.min(0.25, dist * 0.35);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const sway = Math.sin(t * Math.PI) * amp;
    points.push({
      lat: origin.lat + dLat * t + -dLng * sway,
      lng: origin.lng + dLng * t + dLat * sway,
    });
  }
  return points;
}

function pointAlong(route: LatLng[], t: number): LatLng {
  const clamped = Math.min(1, Math.max(0, t));
  const scaled = clamped * (route.length - 1);
  const idx = Math.min(route.length - 2, Math.floor(scaled));
  const f = scaled - idx;
  return {
    lat: route[idx].lat + (route[idx + 1].lat - route[idx].lat) * f,
    lng: route[idx].lng + (route[idx + 1].lng - route[idx].lng) * f,
  };
}

const svgIcon = (bg: string, inner: string, pulse = false) => `
  <div class="get-marker-icon" style="background:${bg}">
    ${pulse ? '<span class="get-rider-pulse" aria-hidden="true"></span>' : ""}
    <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>
  </div>`;

const STORE_PATH = '<path d="M4 9.5 5 4h14l1 5.5"/><path d="M4.5 9.5h15V20h-15z"/><path d="M9.5 20v-5h5v5"/>';
const HOUSE_PATH = '<path d="M3.5 11 12 4l8.5 7"/><path d="M6 10v9h12v-9"/>';
const MOPED_PATH =
  '<circle cx="5.5" cy="17.5" r="3"/><circle cx="18.5" cy="17.5" r="3"/><path d="M8.5 17.5h7"/><path d="M15.5 17.5 17 9h3.5"/><path d="M5.5 17.5 9 9.5h2.5"/><path d="M11 9.5h4"/>';

/**
 * Real OpenStreetMap tracking: the destination pin is your saved address,
 * the rider animates along a simulated route in sync with the demo clock.
 */
export function LiveMap({ order, restaurant }: { order: Order; restaurant: LatLng | null }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const riderRef = useRef<Marker | null>(null);
  const [ready, setReady] = useState(false);

  // Destination falls back to a spot just beside the restaurant branch when the
  // order carries no pin (rare) — never to a hardcoded city.
  const origin: LatLng = restaurant ?? { lat: 14.5706, lng: 121.0253 };
  const hasPin = typeof order.lat === "number" && typeof order.lng === "number";
  const dest: LatLng = hasPin
    ? { lat: order.lat as number, lng: order.lng as number }
    : { lat: origin.lat + 0.006, lng: origin.lng - 0.005 };
  const routeRef = useRef<LatLng[]>(buildRoute(origin, dest));
  const orderRef = useRef(order);
  orderRef.current = order;

  useEffect(() => {
    let cancelled = false;
    let raf = 0;
    void (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
        center: [dest.lat, dest.lng],
        zoom: 15,
        scrollWheelZoom: false,
      });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      L.polyline(routeRef.current.map((p) => [p.lat, p.lng] as [number, number]), {
        color: "#00b14f",
        weight: 3,
        opacity: 0.85,
        dashArray: "7 8",
        lineCap: "round",
      }).addTo(map);

      const storeIcon = L.divIcon({
        className: "get-marker-wrapper",
        html: svgIcon("#374151", STORE_PATH),
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });
      const homeIcon = L.divIcon({
        className: "get-marker-wrapper",
        html: svgIcon("#111827", HOUSE_PATH),
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });
      const riderIcon = L.divIcon({
        className: "get-marker-wrapper",
        html: svgIcon("#00b14f", MOPED_PATH, true),
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      L.marker([origin.lat, origin.lng], { icon: storeIcon })
        .addTo(map)
        .bindTooltip(orderRef.current.restaurantName, { direction: "top", offset: [0, -14] });
      L.marker([dest.lat, dest.lng], { icon: homeIcon })
        .addTo(map)
        .bindTooltip("Delivery address (simulated)", { direction: "top", offset: [0, -14] });

      const rider = L.marker([origin.lat, origin.lng], { icon: riderIcon, zIndexOffset: 500 }).addTo(map);
      riderRef.current = rider;

      map.fitBounds(
        [
          [origin.lat, origin.lng],
          [dest.lat, dest.lng],
        ],
        { padding: [36, 36] }
      );

      mapRef.current = map;
      setReady(true);
      window.setTimeout(() => map.invalidateSize(), 150);

      // Smooth rider animation driven by the demo clock.
      const pickupMs = STAGES[2].atMs;
      const animate = () => {
        const r = riderRef.current;
        if (!r) return;
        const elapsed = Date.now() - orderRef.current.createdAt;
        const t =
          elapsed < pickupMs ? 0 : Math.min(1, (elapsed - pickupMs) / (DEMO_DELIVERY_MS - pickupMs));
        const pos = pointAlong(routeRef.current, t);
        r.setLatLng([pos.lat, pos.lng]);
        if (t >= 1) return; // delivered — stop looping
        raf = requestAnimationFrame(animate);
      };
      raf = requestAnimationFrame(animate);
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      mapRef.current?.remove();
      mapRef.current = null;
      riderRef.current = null;
    };
  }, []);

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="h-64 w-full overflow-hidden rounded-2xl border md:h-72"
        role="application"
        aria-label="Live map showing the simulated rider moving toward your address"
      />
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-muted/60 text-sm text-muted-foreground">
          Loading map…
        </div>
      )}
      <div className="pointer-events-none absolute left-3 top-3 z-[500] flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 text-xs font-medium shadow-sm">
        <span className="h-2 w-2 animate-pulse rounded-full bg-primary" aria-hidden="true" />
        Simulated rider — the map is real, the delivery is not
      </div>
    </div>
  );
}
