"use client";

import { ChevronRight } from "lucide-react";
import { useGetStore } from "@/lib/store";
import { peso } from "@/lib/order";

export function CartBar() {
  const view = useGetStore((s) => s.view);
  const go = useGetStore((s) => s.go);
  const cart = useGetStore((s) => s.cart);

  const visible = cart.length > 0 && (view === "home" || view === "restaurant" || view === "orders");
  if (!visible) return null;

  const count = cart.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = cart.reduce((sum, l) => sum + l.qty * l.price, 0);

  return (
    <div className="fixed inset-x-0 bottom-16 z-40 px-4 md:bottom-6">
      <div className="mx-auto w-full max-w-6xl">
        <button
          onClick={() => go("checkout")}
          aria-label="View cart and checkout"
          className="flex w-full items-center justify-between rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-lg transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex items-center gap-3 font-semibold">
            <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-primary-foreground/20 px-2 text-sm">
              {count}
            </span>
            <span className="text-left">
              <span className="block text-sm leading-tight opacity-90">Subtotal</span>
              <span className="block text-base leading-tight">{peso(subtotal)}</span>
            </span>
          </span>
          <span className="flex items-center gap-1 font-bold">
            View Cart
            <ChevronRight className="h-5 w-5" />
          </span>
        </button>
      </div>
    </div>
  );
}
