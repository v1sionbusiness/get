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
