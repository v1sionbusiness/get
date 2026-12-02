# get — Food Delivery

A food order & delivery web app named **get**, inspired by GrabFood. Browse restaurants, build a cart, check out with vouchers, and follow your rider in real time.

## Features

- **Home feed** — promo banners, food categories, featured deals, and a "Restaurants near you" grid (10 restaurants, 50+ menu items with real food photos)
- **Search & category filters** — instantly filter restaurants by name or cuisine
- **Restaurant pages** — cover photo, ratings, delivery info, vouchers, and sectioned menus with quick-add buttons
- **Single-restaurant cart** — GrabFood-style behavior: adding from a new restaurant asks to start a new cart
- **Checkout** — saved + custom delivery addresses, Cash on Delivery / GCash / Card payment options, and a 20%-off voucher (max ₱100)
- **Live order tracking** — status timeline (placed → preparing → rider on the way → delivered) that advances in real time, animated rider map, rider card, and post-delivery rider rating
- **Order history** — persists in localStorage across reloads
- **Responsive** — mobile app-style bottom navigation + cart bar, desktop header and footer

> Demo note: the delivery journey is accelerated — an order completes in ~2.5 minutes so you can watch every stage. Payments and rider calls/chat are simulated.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS 4 + shadcn/ui (New York style, Lucide icons)
- Zustand (persisted cart, orders, and view state)
- Next.js API routes (`GET /api/restaurants`, `POST /api/orders`, `GET /api/orders?id=...`)

## Getting started

```bash
bun install
bun run dev
```

Open http://localhost:3000 and order something.

## Project structure

```
src/
  app/
    page.tsx                  # the whole app (single-page, state-driven views)
    api/restaurants/route.ts  # restaurant catalog endpoint
    api/orders/route.ts       # order creation + lookup endpoint
  components/get/             # get app UI (home, restaurant, checkout, tracking, orders)
  lib/
    data.ts                   # mock restaurant + menu data
    order.ts                  # order model, delivery stages, currency helpers
    store.ts                  # zustand store (cart, orders, navigation)
public/images/                # food photography used across the app
```
