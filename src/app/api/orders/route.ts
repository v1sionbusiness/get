import { NextResponse } from "next/server";
import { RIDERS, stageIndexAt } from "@/lib/order";
import type { Order, OrderItem } from "@/lib/order";

// In-memory demo order store (survives HMR via globalThis).
const globalOrders = globalThis as unknown as { __getOrders?: Map<string, Order> };
const orderStore = globalOrders.__getOrders ?? (globalOrders.__getOrders = new Map<string, Order>());

function paymentLabel(method: string): string {
  switch (method) {
    case "gcash":
      return "GCash";
    case "card":
      return "Credit / Debit Card";
    default:
      return "Cash on Delivery";
  }
}

function toNumber(value: unknown, fallback = 0): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

/** Demo simulator: accepts an optional destination pin for the tracking map. */
function toCoordOrNull(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    for (const key of ["restaurantId", "restaurantName", "address", "payment"]) {
      if (typeof body?.[key] !== "string" || !body[key]) {
        return NextResponse.json({ error: `Missing field: ${key}` }, { status: 400 });
      }
    }
    if (!Array.isArray(body?.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const items: OrderItem[] = body.items.slice(0, 50).map((it: Record<string, unknown>) => ({
      name: String(it?.name ?? "Item"),
      qty: Math.max(1, Math.min(20, Math.round(toNumber(it?.qty, 1)))),
      price: Math.max(0, toNumber(it?.price)),
    }));

    const id = `GT-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const rider = RIDERS[Math.floor(Math.random() * RIDERS.length)];
    const payment = String(body.payment);

    const order: Order = {
      id,
      restaurantId: String(body.restaurantId),
      restaurantName: String(body.restaurantName),
      items,
      subtotal: Math.max(0, toNumber(body.subtotal)),
      deliveryFee: Math.max(0, toNumber(body.deliveryFee)),
      discount: Math.max(0, toNumber(body.discount)),
      total: Math.max(0, toNumber(body.total)),
      payment,
      paymentLabel: paymentLabel(payment),
      address: String(body.address),
      lat: toCoordOrNull(body.lat),
      lng: toCoordOrNull(body.lng),
      rider,
      createdAt: Date.now(),
      etaMinutes: 25 + Math.floor(Math.random() * 10),
    };

    orderStore.set(id, order);
    return NextResponse.json({ order });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    const list = [...orderStore.values()].sort((a, b) => b.createdAt - a.createdAt);
    return NextResponse.json({ orders: list });
  }
  const order = orderStore.get(id);
  if (!order) {
    return NextResponse.json({ error: "Order not found (demo store is in-memory)" }, { status: 404 });
  }
  return NextResponse.json({ order, stage: stageIndexAt(order.createdAt, Date.now()) });
}
