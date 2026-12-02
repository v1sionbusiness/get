"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MenuItem } from "@/lib/data";
import type { Order } from "@/lib/order";

export type View = "home" | "restaurant" | "checkout" | "tracking" | "orders";
export type PaymentMethod = "cash" | "gcash" | "card";

export interface CartLine {
  itemId: string;
  name: string;
  price: number;
  image: string;
  qty: number;
}

interface GetState {
  view: View;
  selectedRestaurantId: string | null;
  searchQuery: string;
  cartRestaurantId: string | null;
  cartRestaurantName: string | null;
  cart: CartLine[];
  address: string;
  payment: PaymentMethod;
  useVoucher: boolean;
  orders: Order[];
  activeOrderId: string | null;

  go: (view: View) => void;
  openRestaurant: (id: string) => void;
  setSearchQuery: (query: string) => void;
  addToCart: (restaurantId: string, restaurantName: string, item: MenuItem, replace: boolean) => void;
  incItem: (itemId: string) => void;
  decItem: (itemId: string) => void;
  clearCart: () => void;
  setAddress: (address: string) => void;
  setPayment: (payment: PaymentMethod) => void;
  setUseVoucher: (use: boolean) => void;
  addOrder: (order: Order) => void;
  openOrder: (id: string) => void;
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
      address: "123 Rizal St, Poblacion, Makati City",
      payment: "cash",
      useVoucher: false,
      orders: [],
      activeOrderId: null,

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

      setAddress: (address) => set({ address }),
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
    }),
    { name: "get-store", version: 1 }
  )
);
