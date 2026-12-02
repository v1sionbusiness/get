"use client";

import { Home, Info, Receipt, ShoppingBag } from "lucide-react";
import { useGetStore } from "@/lib/store";
import { toast } from "@/hooks/use-toast";

export function BottomNav() {
  const view = useGetStore((s) => s.view);
  const go = useGetStore((s) => s.go);
  const cartCount = useGetStore((s) => s.cart.reduce((sum, l) => sum + l.qty, 0));

  if (view === "checkout" || view === "tracking") return null;

  const items = [
    {
      key: "home" as const,
      label: "Home",
      icon: Home,
      active: view === "home" || view === "restaurant",
      onClick: () => go("home"),
    },
    {
      key: "orders" as const,
      label: "Orders",
      icon: Receipt,
      active: view === "orders",
      onClick: () => go("orders"),
    },
    {
      key: "cart" as const,
      label: "Cart",
      icon: ShoppingBag,
      // Checkout is a full-screen view that hides this nav, so the tab
      // never renders in an active state; clicking opens the checkout.
      active: false,
      badge: cartCount,
      onClick: () => {
        if (cartCount > 0) {
          go("checkout");
        } else {
          toast({
            title: "Your cart is empty",
            description: "Add items from a restaurant first.",
          });
        }
      },
    },
    {
      key: "about" as const,
      label: "About",
      icon: Info,
      active: view === "about" || view === "terms" || view === "privacy",
      onClick: () => go("about"),
    },
  ];

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              onClick={item.onClick}
              aria-current={item.active ? "page" : undefined}
              className={`relative flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${
                item.active ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon className="h-5 w-5" />
              {item.label}
              {!!item.badge && item.badge > 0 && (
                <span className="absolute right-1/2 top-2 flex h-4 min-w-4 translate-x-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
