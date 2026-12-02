"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useGetStore } from "@/lib/store";
import { peso } from "@/lib/order";

export function CartBar() {
  const view = useGetStore((s) => s.view);
  const go = useGetStore((s) => s.go);
  const cart = useGetStore((s) => s.cart);

  const visible = cart.length > 0 && (view === "home" || view === "restaurant" || view === "orders");

  const count = cart.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = cart.reduce((sum, l) => sum + l.qty * l.price, 0);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="fixed inset-x-0 bottom-16 z-40 px-4 md:bottom-6"
        >
          <div className="mx-auto w-full max-w-6xl">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => go("checkout")}
              aria-label="View cart and checkout"
              className="flex w-full items-center justify-between rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-lg transition-shadow hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
