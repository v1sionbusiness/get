"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "@/components/get/header";
import { Footer } from "@/components/get/footer";
import { BottomNav } from "@/components/get/bottom-nav";
import { CartBar } from "@/components/get/cart-bar";
import { SimulatorNotice } from "@/components/get/simulator-notice";
import { HomeView } from "@/components/get/home-view";
import { RestaurantView } from "@/components/get/restaurant-view";
import { CheckoutView } from "@/components/get/checkout-view";
import { TrackingView } from "@/components/get/tracking-view";
import { OrdersView } from "@/components/get/orders-view";
import { AboutView, PrivacyView, TermsView } from "@/components/get/legal-views";
import { viewTransition } from "@/components/get/motion-presets";
import { Skeleton } from "@/components/ui/skeleton";
import type { Restaurant } from "@/lib/data";
import { useGetStore } from "@/lib/store";

function AppSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6">
      <Skeleton className="h-10 w-full max-w-md" />
      <Skeleton className="h-40 w-full rounded-2xl" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-56 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

const LEGAL_TITLES: Record<string, string> = {
  about: "About get",
  terms: "Terms & Conditions",
  privacy: "Privacy Policy",
};

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [restaurants, setRestaurants] = useState<Restaurant[] | null>(null);
  const [loadError, setLoadError] = useState(false);

  const view = useGetStore((s) => s.view);
  const go = useGetStore((s) => s.go);
  const selectedRestaurantId = useGetStore((s) => s.selectedRestaurantId);
  const cartRestaurantId = useGetStore((s) => s.cartRestaurantId);
  const activeOrderId = useGetStore((s) => s.activeOrderId);
  const orders = useGetStore((s) => s.orders);

  useEffect(() => {
    setMounted(true);
  }, []);

  const load = useCallback(async () => {
    setLoadError(false);
    setRestaurants(null);
    try {
      const res = await fetch("/api/restaurants");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { restaurants: Restaurant[] };
      if (!Array.isArray(data.restaurants) || data.restaurants.length === 0) {
        throw new Error("Empty restaurant list");
      }
      setRestaurants(data.restaurants);
    } catch {
      setLoadError(true);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const restaurant = restaurants?.find((r) => r.id === selectedRestaurantId) ?? null;
  const cartRestaurant = restaurants?.find((r) => r.id === cartRestaurantId) ?? null;
  const activeOrder = orders.find((o) => o.id === activeOrderId) ?? null;

  // View guards: keep the app in a consistent state after reloads.
  useEffect(() => {
    if (!mounted) return;
    if (view === "restaurant" && restaurants && !restaurant) go("home");
    if (view === "checkout" && restaurants && !cartRestaurant) go("home");
    if (view === "tracking" && !activeOrder) go("home");
  }, [mounted, view, restaurants, restaurant, cartRestaurant, activeOrder, go]);

  const headerTitle =
    view === "restaurant"
      ? undefined
      : view === "checkout"
        ? "Checkout"
        : view === "tracking"
          ? "Track order"
          : view === "orders"
            ? undefined
            : LEGAL_TITLES[view];

  const handleBack = () => {
    if (view === "restaurant") go("home");
    else if (view === "checkout") go(cartRestaurantId ? "restaurant" : "home");
    else if (view === "tracking") go("orders");
    else go("home");
  };

  const renderView = () => {
    switch (view) {
      case "home":
        return (
          <HomeView
            restaurants={restaurants ?? []}
            loading={restaurants === null}
            error={loadError}
            onRetry={() => void load()}
          />
        );
      case "restaurant":
        return restaurant ? <RestaurantView restaurant={restaurant} /> : null;
      case "checkout":
        return cartRestaurant ? <CheckoutView restaurant={cartRestaurant} /> : null;
      case "tracking":
        return activeOrder ? <TrackingView order={activeOrder} /> : null;
      case "orders":
        return <OrdersView orders={orders} />;
      case "about":
        return <AboutView />;
      case "terms":
        return <TermsView />;
      case "privacy":
        return <PrivacyView />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-muted/40">
      <SimulatorNotice />
      <Header
        title={headerTitle}
        onBack={view === "home" ? undefined : handleBack}
      />

      <main className="flex-1 pb-24 md:pb-0">
        {!mounted ? (
          <AppSkeleton />
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={view} {...viewTransition}>
              {renderView()}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      <Footer />
      <CartBar />
      <BottomNav />
    </div>
  );
}
