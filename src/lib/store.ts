"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MenuItem } from "@/lib/data";
import type { Order } from "@/lib/order";

export type View =
  | "home"
  | "restaurant"
  | "checkout"
  | "tracking"
  | "orders"
  | "about"
  | "terms"
  | "privacy";

export type PaymentMethod = "cash" | "gcash" | "card";

export interface CartLine {
  itemId: string;
  name: string;
  price: number;
  image: string;
  qty: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  address: string;
  lat: number | null;
  lng: number | null;
}

export const DEFAULT_ADDRESSES: SavedAddress[] = [
  {
    id: "home",
    label: "Home",
    address: "123 Rizal St, Poblacion, Makati City",
    lat: 14.5706,
    lng: 121.0253,
  },
  {
    id: "work",
    label: "Work",
    address: "Unit 8B, The Rise, Makati City",
    lat: 14.5625,
    lng: 121.0185,
  },
  {
    id: "aunt",
    label: "Aunt's place",
    address: "12 Katipunan Ave, Quezon City",
    lat: 14.6395,
    lng: 121.0765,
  },
];

interface GetState {
  view: View;
  selectedRestaurantId: string | null;
  searchQuery: string;
  cartRestaurantId: string | null;
  cartRestaurantName: string | null;
  cart: CartLine[];
  addresses: SavedAddress[];
  activeAddressId: string;
  payment: PaymentMethod;
  useVoucher: boolean;
  orders: Order[];
  activeOrderId: string | null;
  simAcked: boolean;

  go: (view: View) => void;
  openRestaurant: (id: string) => void;
  setSearchQuery: (query: string) => void;
  addToCart: (restaurantId: string, restaurantName: string, item: MenuItem, replace: boolean) => void;
  incItem: (itemId: string) => void;
  decItem: (itemId: string) => void;
  clearCart: () => void;
  setActiveAddress: (id: string) => void;
  addAddress: (address: Omit<SavedAddress, "id">) => void;
  /** Persist geocoded coordinates for a saved address (simulator, local only). */
  updateAddressCoords: (id: string, lat: number, lng: number) => void;
  removeAddress: (id: string) => void;
  setPayment: (payment: PaymentMethod) => void;
  setUseVoucher: (use: boolean) => void;
  addOrder: (order: Order) => void;
  openOrder: (id: string) => void;
  ackSimulator: () => void;
}

export const useGetStore = create<GetState>()(
  persist(
    (set) => ({
      view: "home",
      selectedRestaurantId: null,
      searchQuery: "",
      cartRestaurantId: null,
      cartRestaurantName: null,
      cart: [],
      addresses: DEFAULT_ADDRESSES,
      activeAddressId: "home",
      payment: "cash",
      useVoucher: false,
      orders: [],
      activeOrderId: null,
      simAcked: false,

      go: (view) => set({ view }),

      openRestaurant: (id) => set({ selectedRestaurantId: id, view: "restaurant", searchQuery: "" }),

      setSearchQuery: (query) => set({ searchQuery: query }),

      addToCart: (restaurantId, restaurantName, item, replace) =>
        set((state) => {
          const line: CartLine = {
            itemId: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            qty: 1,
          };
          if (replace) {
            return {
              cartRestaurantId: restaurantId,
              cartRestaurantName: restaurantName,
              cart: [line],
            };
          }
          const existing = state.cart.find((l) => l.itemId === item.id);
          const cart = existing
            ? state.cart.map((l) => (l.itemId === item.id ? { ...l, qty: l.qty + 1 } : l))
            : [...state.cart, line];
          return { cartRestaurantId: restaurantId, cartRestaurantName: restaurantName, cart };
        }),

      incItem: (itemId) =>
        set((state) => ({
          cart: state.cart.map((l) => (l.itemId === itemId ? { ...l, qty: l.qty + 1 } : l)),
        })),

      decItem: (itemId) =>
        set((state) => ({
          cart: state.cart.flatMap((l) => {
            if (l.itemId !== itemId) return [l];
            return l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : [];
          }),
        })),

      clearCart: () => set({ cart: [], cartRestaurantId: null, cartRestaurantName: null, useVoucher: false }),

      setActiveAddress: (id) => set({ activeAddressId: id }),

      addAddress: (address) =>
        set((state) => {
          const id = `addr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
          return {
            addresses: [...state.addresses, { ...address, id }],
            activeAddressId: id,
          };
        }),

      updateAddressCoords: (id, lat, lng) =>
        set((state) => ({
          addresses: state.addresses.map((a) => (a.id === id ? { ...a, lat, lng } : a)),
        })),

      removeAddress: (id) =>
        set((state) => {
          const addresses = state.addresses.filter((a) => a.id !== id);
          const safeAddresses = addresses.length > 0 ? addresses : DEFAULT_ADDRESSES;
          const activeAddressId =
            state.activeAddressId !== id
              ? state.activeAddressId
              : safeAddresses[0].id;
          return { addresses: safeAddresses, activeAddressId };
        }),

      setPayment: (payment) => set({ payment }),
      setUseVoucher: (useVoucher) => set({ useVoucher }),

      addOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders],
          activeOrderId: order.id,
          cart: [],
          cartRestaurantId: null,
          cartRestaurantName: null,
          useVoucher: false,
        })),

      openOrder: (id) => set({ activeOrderId: id, view: "tracking" }),

      ackSimulator: () => set({ simAcked: true }),
    }),
    {
      name: "get-store",
      version: 3,
      migrate: (persisted) => {
        const p = { ...((persisted ?? {}) as Record<string, unknown>) };
        // Fold the legacy flat address field (v1) into the saved-address list.
        const legacy = typeof p.address === "string" ? p.address.trim() : "";
        delete p.address;
        const existing = Array.isArray(p.addresses) ? (p.addresses as SavedAddress[]) : [];
        const addresses = existing.length > 0 ? [...existing] : [...DEFAULT_ADDRESSES];
        if (legacy && !addresses.some((a) => a.address === legacy)) {
          addresses.push({ id: "saved-legacy", label: "My address", address: legacy, lat: null, lng: null });
        }
        // v3: sanitize saved addresses and legacy orders. Orders placed before
        // the simulator edition carry no lat/lng at all (undefined, not null),
        // which used to break the tracking map's coordinate checks.
        const sanitizedAddresses = addresses.map((a) => ({
          ...a,
          lat: typeof a.lat === "number" ? a.lat : null,
          lng: typeof a.lng === "number" ? a.lng : null,
        }));
        const orders = Array.isArray(p.orders)
          ? (p.orders as Order[]).map((o) => ({
              ...o,
              lat: typeof o?.lat === "number" ? o.lat : null,
              lng: typeof o?.lng === "number" ? o.lng : null,
            }))
          : [];
        return {
          ...(p as object),
          addresses: sanitizedAddresses,
          orders,
          activeAddressId:
            typeof p.activeAddressId === "string" &&
            sanitizedAddresses.some((a) => a.id === p.activeAddressId)
              ? (p.activeAddressId as string)
              : sanitizedAddresses[0].id,
          simAcked: Boolean(p.simAcked),
        } as GetState;
      },
    }
  )
);

/** Convenience selector: the address currently used for delivery. */
export function selectActiveAddress(state: GetState): SavedAddress {
  const list = Array.isArray(state.addresses) && state.addresses.length > 0
    ? state.addresses
    : DEFAULT_ADDRESSES;
  return (
    list.find((a) => a.id === state.activeAddressId && typeof a.address === "string") ??
    list.find((a) => typeof a.address === "string") ??
    DEFAULT_ADDRESSES[0]
  );
}
