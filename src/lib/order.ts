export interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

export interface Rider {
  name: string;
  vehicle: string;
  plate: string;
}

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  payment: string;
  paymentLabel: string;
  address: string;
  /** Destination pin used by the demo tracking map (null when unavailable). */
  lat: number | null;
  lng: number | null;
  rider: Rider;
  createdAt: number;
  etaMinutes: number;
}

export const RIDERS: Rider[] = [
  { name: "Miguel Santos", vehicle: "Honda Click 125i", plate: "NXT 4821" },
  { name: "Carlo Reyes", vehicle: "Yamaha Mio i125", plate: "FTZ 9034" },
  { name: "Jomar Dizon", vehicle: "Honda BeAT", plate: "KLV 2276" },
  { name: "Paolo Mendoza", vehicle: "Suzuki Skydrive", plate: "MQR 6410" },
];

export function paymentLabel(method: string): string {
  switch (method) {
    case "gcash":
      return "GCash";
    case "card":
      return "Credit / Debit Card";
    default:
      return "Cash on Delivery";
  }
}

export interface CreateOrderInput {
  restaurantId: string;
  restaurantName: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  payment: string;
  address: string;
  lat: number | null;
  lng: number | null;
}

function clampQty(qty: number): number {
  return Math.max(1, Math.min(20, Math.round(qty)));
}

/**
 * Builds a simulated order entirely in the browser. The app is a static
 * export (GitHub Pages), so there is no server to keep an order store —
 * orders live in the persisted zustand store instead.
 */
export function createOrder(input: CreateOrderInput): Order {
  const id = `GT-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;
  return {
    id,
    restaurantId: input.restaurantId,
    restaurantName: input.restaurantName,
    items: input.items.slice(0, 50).map((it) => ({
      name: it.name || "Item",
      qty: clampQty(it.qty),
      price: Math.max(0, Number(it.price) || 0),
    })),
    subtotal: Math.max(0, input.subtotal),
    deliveryFee: Math.max(0, input.deliveryFee),
    discount: Math.max(0, input.discount),
    total: Math.max(0, input.total),
    payment: input.payment,
    paymentLabel: paymentLabel(input.payment),
    address: input.address,
    lat: input.lat,
    lng: input.lng,
    rider: RIDERS[Math.floor(Math.random() * RIDERS.length)],
    createdAt: Date.now(),
    etaMinutes: 25 + Math.floor(Math.random() * 10),
  };
}

/**
 * Demo mode: the whole delivery journey is accelerated to ~2.5 minutes
 * so users can watch the order move through every stage in real time.
 */
export const DEMO_DELIVERY_MS = 150_000;

export interface Stage {
  key: "placed" | "preparing" | "pickup" | "delivered";
  label: string;
  description: string;
  atMs: number;
}

export const STAGES: Stage[] = [
  { key: "placed", label: "Order placed", description: "We sent your order to the restaurant.", atMs: 0 },
  { key: "preparing", label: "Preparing your food", description: "The restaurant is cooking your order.", atMs: 25_000 },
  { key: "pickup", label: "Rider on the way", description: "Your rider picked up your order and is heading to you.", atMs: 80_000 },
  { key: "delivered", label: "Delivered", description: "Enjoy your meal. Rate your rider below.", atMs: DEMO_DELIVERY_MS },
];

export function stageIndexAt(createdAt: number, now: number): number {
  const elapsed = now - createdAt;
  let index = 0;
  for (let i = 0; i < STAGES.length; i++) {
    if (elapsed >= STAGES[i].atMs) index = i;
  }
  return index;
}

export function etaText(createdAt: number, now: number): string {
  const remaining = DEMO_DELIVERY_MS - (now - createdAt);
  if (remaining <= 0) return "Delivered";
  const minutes = Math.max(1, Math.ceil(remaining / 60_000));
  return `Arriving in ~${minutes} min`;
}

export function deliveryProgress(createdAt: number, now: number): number {
  const ratio = (now - createdAt) / DEMO_DELIVERY_MS;
  return Math.min(1, Math.max(0, ratio));
}

/** Deterministic currency formatting so server and client render identically. */
export function peso(n: number): string {
  const rounded = Math.round(n);
  const negative = rounded < 0;
  const digits = Math.abs(rounded).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${negative ? "-" : ""}₱${digits}`;
}

export function isDelivered(createdAt: number, now: number): boolean {
  return now - createdAt >= DEMO_DELIVERY_MS;
}

/**
 * Simulated "restaurant branch" position.
 *
 * The demo restaurants carry fixed coordinates (Metro Manila), but the user's
 * delivery address can be anywhere in the Philippines. To keep the tracking
 * map believable for every address, the branch is placed 400–1,300 m from the
 * delivery address, in a direction deterministically derived from the
 * restaurant id (same restaurant always maps to the same relative spot).
 */
export function simulatedBranchCoords(
  restaurantId: string,
  fallback: { lat: number; lng: number },
  dest: { lat: number | null; lng: number | null }
): { lat: number; lng: number } {
  if (dest.lat === null || dest.lng === null) return fallback;
  let h = 0;
  for (let i = 0; i < restaurantId.length; i++) {
    h = (h * 31 + restaurantId.charCodeAt(i)) >>> 0;
  }
  const angle = (h % 360) * (Math.PI / 180);
  const distKm = 0.4 + ((h >> 8) % 900) / 1000; // 0.4 – 1.3 km
  const latRad = (dest.lat * Math.PI) / 180;
  return {
    lat: dest.lat + (distKm * Math.cos(angle)) / 111.32,
    lng: dest.lng + (distKm * Math.sin(angle)) / (111.32 * Math.cos(latRad)),
  };
}
