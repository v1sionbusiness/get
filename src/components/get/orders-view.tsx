"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Receipt, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { isDelivered, peso, stageIndexAt } from "@/lib/order";
import type { Order } from "@/lib/order";
import { useGetStore } from "@/lib/store";
import { fadeUp, staggerContainer } from "@/components/get/motion-presets";

function StatusChip({ order, now }: { order: Order; now: number }) {
  const delivered = isDelivered(order.createdAt, now);
  return delivered ? (
    <Badge className="bg-primary text-primary-foreground">Delivered</Badge>
  ) : (
    <Badge variant="secondary">In progress</Badge>
  );
}

export function OrdersView({ orders }: { orders: Order[] }) {
  const go = useGetStore((s) => s.go);
  const openOrder = useGetStore((s) => s.openOrder);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 5000);
    return () => clearInterval(timer);
  }, []);

  if (orders.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 px-4 py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <ShoppingBag className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-lg font-bold">No orders yet</h1>
          <p className="text-sm text-muted-foreground">
            Your orders will show up here once you make your first order.
          </p>
        </div>
        <Button onClick={() => go("home")}>Browse restaurants</Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-3 px-4 py-6">
      <h1 className="text-xl font-bold">Your orders</h1>
      <p className="text-sm text-muted-foreground">
        All orders are simulated and stored only in this browser.
      </p>
      <motion.div variants={staggerContainer} initial="hidden" animate="show" className="space-y-3">
        {orders.map((order) => (
          <motion.button
            key={order.id}
            variants={fadeUp}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => openOrder(order.id)}
            className="flex w-full items-center gap-4 rounded-xl border bg-card p-4 text-left shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`View order ${order.id} from ${order.restaurantName}`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Receipt className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold">{order.restaurantName}</span>
              <span className="block truncate text-sm text-muted-foreground">
                Order {order.id} — {format(new Date(order.createdAt), "MMM d, yyyy h:mm a")}
              </span>
              <span className="block text-sm text-muted-foreground">
                {order.items.reduce((sum, i) => sum + i.qty, 0)} item(s) — {peso(order.total)}
              </span>
            </span>
            <StatusChip order={order} now={now} />
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
