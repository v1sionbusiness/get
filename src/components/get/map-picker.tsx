"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap, Marker } from "leaflet";

export interface PickedLocation {
  lat: number;
  lng: number;
  address: string;
}

const DEFAULT_CENTER = { lat: 14.5706, lng: 121.0253 }; // Poblacion, Makati (demo)

export async function reverseGeocode(lat: number, lng: number): Promise<string | null> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
      { headers: { Accept: "application/json" } }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { display_name?: string };
    return typeof data.display_name === "string" ? data.display_name : null;
  } catch {
    return null;
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Forward-geocode a typed address via Nominatim, with retries.
 *
 * Nominatim rate-limits to ~1 request per second and can 4xx on very long
 * query strings, so each attempt waits a beat and progressively simplifies
 * the query (dropping unit/house-number segments from the front). Without
 * this, a single failed lookup used to silently anchor the demo rider at the
 * restaurant branch — e.g. a Bocaue address showing a rider in Manila.
 */
export async function geocodeAddress(address: string): Promise<{ lat: number; lng: number } | null> {
  const parts = address.split(",").map((p) => p.trim()).filter(Boolean);
  const queries = [address, ...[3, 2].map((n) => (parts.length > n ? parts.slice(-n).join(", ") : null))].filter(
    (q): q is string => Boolean(q)
  );
  for (let attempt = 0; attempt < queries.length; attempt++) {
    if (attempt > 0) await sleep(1_100); // stay under the Nominatim rate limit
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
          queries[attempt]
        )}&limit=1&countrycodes=ph`,
        { headers: { Accept: "application/json" } }
      );
      if (!res.ok) continue;
      const hits = (await res.json()) as { lat: string; lon: string }[];
      const lat = parseFloat(hits[0]?.lat ?? "");
      const lng = parseFloat(hits[0]?.lon ?? "");
      if (Number.isFinite(lat) && Number.isFinite(lng)) return { lat, lng };
    } catch {
      // network hiccup — try the next attempt
    }
  }
  return null;
}

/**
 * Interactive OpenStreetMap picker (Leaflet, no API key needed).
 * Click anywhere or drag the pin to set your delivery location.
 * Everything here is client-side; delivery itself is simulated.
 */
export function MapPicker({
  value,
  onPick,
  height = 260,
}: {
  value: PickedLocation | null;
  onPick: (loc: PickedLocation) => void;
  height?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markerRef = useRef<Marker | null>(null);
  const LRef = useRef<typeof import("leaflet") | null>(null);
  const pickRef = useRef(onPick);
  const [ready, setReady] = useState(false);
  const [hint, setHint] = useState<string | null>(null);

  // Keep the latest callback without re-binding the map.
  useEffect(() => {
    pickRef.current = onPick;
  }, [onPick]);

  // Create the map once on mount (leaflet is imported dynamically to stay SSR-safe).
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current || mapRef.current) return;
      LRef.current = L;

      const start = value ?? DEFAULT_CENTER;
      const map = L.map(containerRef.current, {
        center: [start.lat, start.lng],
        zoom: 16,
        scrollWheelZoom: true,
      });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      const pinIcon = L.divIcon({
        className: "get-pin-wrapper",
        html: '<div class="get-pin-dot" aria-hidden="true"></div>',
        iconSize: [28, 36],
        iconAnchor: [14, 34],
      });

      const marker = L.marker([start.lat, start.lng], { draggable: true, icon: pinIcon }).addTo(map);
      markerRef.current = marker;

      const resolveAt = async (lat: number, lng: number) => {
        setHint("Looking up address…");
        const name = await reverseGeocode(lat, lng);
        setHint(null);
        pickRef.current({
          lat,
          lng,
          address: name ?? "Pinned location (address unavailable — you can type it manually)",
        });
      };

      marker.on("dragend", () => {
        const { lat, lng } = marker.getLatLng();
        void resolveAt(lat, lng);
      });
      map.on("click", (e) => {
        marker.setLatLng(e.latlng);
        void resolveAt(e.latlng.lat, e.latlng.lng);
      });

      mapRef.current = map;
      setReady(true);
      window.setTimeout(() => map.invalidateSize(), 150);
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  // Follow external value changes (e.g. a search-result click).
  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker || !value) return;
    const cur = marker.getLatLng();
    if (Math.abs(cur.lat - value.lat) > 1e-6 || Math.abs(cur.lng - value.lng) > 1e-6) {
      marker.setLatLng([value.lat, value.lng]);
      map.flyTo([value.lat, value.lng], Math.max(map.getZoom(), 16), { duration: 0.8 });
    }
  }, [value]);

  return (
    <div className="space-y-1.5">
      <div
        ref={containerRef}
        style={{ height }}
        className="w-full overflow-hidden rounded-xl border"
        role="application"
        aria-label="Map picker — click the map or drag the pin to choose your delivery location"
      />
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {ready ? hint ?? "Click the map or drag the pin. Real map © OpenStreetMap contributors." : "Loading map…"}
      </p>
    </div>
  );
}
