# get — Food Delivery Simulator

A food order & delivery **simulator** named **get**, inspired by GrabFood. Browse real fast-food menus, pin your address on a real map, and follow your simulated rider — with **no real orders, no real payments, no real deliveries**.

## Features

- **Real PH fast-food chains (simulated listings)** — Jollibee, McDonald's, KFC, Burger King, Wendy's, Chowking, Mang Inasal, Greenwich, Pizza Hut, Popeyes, Shakey's, Starbucks, plus 10 indie demo shops — 22 restaurants and 200+ menu items
- **Accurate food photography** — every menu item has a dedicated, consistently styled dish photo (no mismatched stock images)
- **Real map, simulated delivery** — search your address via OpenStreetMap (Nominatim) or drop a pin on an interactive Leaflet map; the tracking map draws a local route from a simulated branch near *your* address to your door, with an animated rider
- **Simulator-first UX** — first-visit notice, dismissible SIMULATOR banner, mock GCash/card dialogs, disclaimers in checkout, tracking, and footer — nothing ever charges real money
- **Single-restaurant cart** — GrabFood-style behavior: adding from a new restaurant asks to start a new cart
- **Checkout** — saved addresses (with map pins), Cash on Delivery / GCash / Card (all mock), 20%-off voucher (max ₱100)
- **Live order tracking** — placed → preparing → rider on the way → delivered in ~2.5 minutes, with live map, rider card, and rating
- **Info pages** — About, Terms & Conditions, and Privacy Policy written for the demo
- **Custom brand** — hand-crafted SVG logo (header, favicon) with pin + delivery-bag mark
- **Framer Motion animations** — view transitions, staggered cards, animated cart badge, rider pulse
- **Responsive** — mobile bottom nav + cart bar, desktop header and footer

> Demo note: the delivery journey is accelerated — an order completes in ~2.5 minutes so you can watch every stage. Payments and rider calls/chat are simulated.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS 4 + shadcn/ui (New York style, Lucide icons)
- [Leaflet](https://leafletjs.com/) + OpenStreetMap tiles/Nominatim geocoding (no API key needed)
- [Framer Motion](https://motion.dev/) animations
- Zustand (persisted cart, addresses, orders, and view state)
- 100% static: menus and orders live in the browser, no backend

## Deployment

The app deploys to **GitHub Pages** as a fully static export:

- Live URL: https://v1sionbusiness.github.io/get/
- Workflow: `.github/workflows/deploy-pages.yml` (runs on every push to `main`)
- Build: `bun run build:pages` → static `out/` with `basePath: /get`

## Getting started

```bash
bun install
bun run dev
```

Open http://localhost:3000, pin your address on the map, and place a simulated order.

## Project structure

```
src/
  app/
    page.tsx                  # the whole app (single-page, state-driven views)
  components/get/             # get app UI (home, restaurant, checkout, tracking, orders, maps, legal)
  lib/
    data.ts                   # simulated restaurant + menu data (real chains, demo prices)
    order.ts                  # order model, delivery stages, geo helpers, currency formatting
    store.ts                  # zustand store (cart, addresses, orders, navigation)
public/images/food/           # generated dish photography (one image per food type)
public/logo.svg               # brand icon (pin + delivery bag)
```

## Trademark & disclaimer

Real brand names and menu item names appear for **simulation purposes only**. This project is not affiliated with, endorsed by, or connected to any listed brand. All images are original generated illustrations of generic dishes, prices are illustrative, and no real transactions take place.
