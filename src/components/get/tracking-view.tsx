"use client";

import { useEffect, useState } from "react";
import {
  Bike,
  Check,
  ChefHat,
  Home,
  MapPin,
  MessageCircle,
  Phone,
  Receipt,
  Star,
  Store,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LiveMap } from "@/components/get/live-map";
import { STAGES, deliveryProgress, etaText, peso, simulatedBranchCoords, stageIndexAt } from "@/lib/order";
import type { Order } from "@/lib/order";
import { restaurants } from "@/lib/data";
import { useGetStore } from "@/lib/store";
import { toast } from "@/hooks/use-toast";

const STAGE_ICONS = [Receipt, ChefHat, Bike, Home];

export function TrackingView({ order }: { order: Order }) {
  const go = useGetStore((s) => s.go);
  const [now, setNow] = useState(() => Date.now());
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const stageIdx = stageIndexAt(order.createdAt, now);
  const progress = deliveryProgress(order.createdAt, now);
  const delivered = stageIdx >= STAGES.length - 1;
  const eta = etaText(order.createdAt, now);

  return (
    <div className="mx-auto w-full max-w-2xl space-y-4 px-4 py-6">
      <section aria-label="Delivery status" className="rounded-2xl bg-primary p-6 text-primary-foreground">
        <p className="text-sm opacity-90">
          Order {order.id} — {order.restaurantName}
        </p>
        <h1 className="mt-1 text-3xl font-extrabold">{eta}</h1>
        <div
          className="mt-4 h-2 w-full overflow-hidden rounded-full bg-primary-foreground/25"
          role="progressbar"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-primary-foreground transition-all duration-1000"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
        <p className="mt-2 text-xs opacity-80">
          Demo mode: the delivery journey is accelerated and completes in about 2.5 minutes.
        </p>
        <Badge
          variant="outline"
          className="mt-3 border-primary-foreground/40 bg-primary-foreground/10 text-primary-foreground"
        >
          Simulator — no real rider, no real food
        </Badge>
      </section>

      {typeof order.lat === "number" && typeof order.lng === "number" ? (
        <section aria-label="Rider location map">
          <LiveMap
            order={order}
            restaurant={
              restaurants.find((r) => r.id === order.restaurantId)
                ? simulatedBranchCoords(
                    order.restaurantId,
                    {
                      lat: restaurants.find((r) => r.id === order.restaurantId)!.lat,
                      lng: restaurants.find((r) => r.id === order.restaurantId)!.lng,
                    },
                    { lat: order.lat as number, lng: order.lng as number }
                  )
                : null
            }
          />
        </section>
      ) : (
        <section aria-label="Rider location map" className="relative h-40 overflow-hidden rounded-2xl border">
          <div className="absolute inset-0 bg-gradient-to-br from-accent via-background to-accent" aria-hidden="true" />
          <svg
            viewBox="0 0 100 40"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full text-primary/60"
            aria-hidden="true"
          >
            <path
              d="M8 32 C 30 6, 68 36, 92 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.8"
              strokeDasharray="3 2.5"
            />
          </svg>
          <div className="absolute left-3 top-1/2 flex -translate-y-1/2 items-center gap-2" aria-hidden="true">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
              <Store className="h-4 w-4" />
            </span>
            <span className="rounded-md bg-background/90 px-2 py-1 text-xs font-medium shadow-sm">
              {order.restaurantName}
            </span>
          </div>
          <div
            className="absolute top-[62%] flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-1000"
            style={{ left: `calc(${8 + progress * 78}% - 18px)` }}
            aria-hidden="true"
          >
            <Bike className="h-4 w-4" />
          </div>
          <div className="absolute bottom-3 right-3 flex items-center gap-2" aria-hidden="true">
            <span className="rounded-md bg-background/90 px-2 py-1 text-xs font-medium shadow-sm">
              {order.address.split(",")[0]}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background shadow">
              <MapPin className="h-4 w-4" />
            </span>
          </div>
          <p className="absolute inset-x-3 bottom-1 text-[10px] text-muted-foreground">
            Tip: save an address with a map pin at checkout to unlock the live map view.
          </p>
        </section>
      )}

      {stageIdx >= 1 ? (
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-primary text-primary-foreground">
                {order.rider.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{order.rider.name}</p>
              <p className="text-sm text-muted-foreground">
                Your rider — {order.rider.vehicle}, plate {order.rider.plate}
              </p>
            </div>
            <Button
              variant="outline"
              size="icon"
              aria-label={`Call rider ${order.rider.name}`}
              onClick={() =>
                toast({ title: "Calling rider", description: "Demo mode: calls are not connected." })
              }
            >
              <Phone className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label={`Message rider ${order.rider.name}`}
              onClick={() =>
                toast({ title: "Rider chat", description: "Demo mode: chat is not connected." })
              }
            >
              <MessageCircle className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-4 text-sm text-muted-foreground">
            Finding a rider near {order.restaurantName}...
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Delivery progress</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-0">
            {STAGES.map((stage, i) => {
              const Icon = STAGE_ICONS[i];
              const done = i < stageIdx;
              const current = i === stageIdx;
              return (
                <li key={stage.key} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                        done || current
                          ? "bg-primary text-primary-foreground"
                          : "border bg-muted text-muted-foreground"
                      } ${current && !delivered ? "ring-4 ring-primary/20" : ""}`}
                    >
                      {done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                    </span>
                    {i < STAGES.length - 1 && (
                      <span
                        className={`my-1 w-0.5 flex-1 rounded ${done ? "bg-primary" : "bg-border"}`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className={`pb-6 ${i === STAGES.length - 1 ? "pb-1" : ""}`}>
                    <p
                      className={`text-sm font-semibold ${
                        current || done ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {stage.label}
                      {current && !delivered && (
                        <span className="ml-2 inline-flex h-2 w-2 animate-pulse rounded-full bg-primary" aria-label="in progress" />
                      )}
                    </p>
                    <p className="text-sm text-muted-foreground">{stage.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </CardContent>
      </Card>

      {delivered && (
        <Card>
          <CardContent className="p-4 text-center">
            <p className="font-semibold">Rate your rider</p>
            <div className="mt-2 flex justify-center gap-1" role="radiogroup" aria-label="Rider rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  role="radio"
                  aria-checked={rating === n}
                  aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
                  onClick={() => {
                    setRating(n);
                    toast({
                      title: "Thanks for rating your rider",
                      description: `${n} star${n > 1 ? "s" : ""} for ${order.rider.name}.`,
                    });
                  }}
                  className="rounded p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Star
                    className={`h-6 w-6 transition-colors ${
                      n <= rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Order summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1.5 text-sm">
          {order.items.map((item) => (
            <div key={item.name} className="flex justify-between">
              <span className="text-muted-foreground">
                {item.qty} × {item.name}
              </span>
              <span>{peso(item.price * item.qty)}</span>
            </div>
          ))}
          <Separator className="my-2" />
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span>
            <span>{peso(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Delivery fee</span>
            <span>{order.deliveryFee === 0 ? "FREE" : peso(order.deliveryFee)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-primary">
              <span>Voucher discount</span>
              <span>-{peso(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between pt-1 font-bold">
            <span>Total ({order.paymentLabel})</span>
            <span>{peso(order.total)}</span>
          </div>
          <p className="pt-2 text-xs text-muted-foreground">
            Delivering to: {order.address}
          </p>
          <p className="text-xs text-muted-foreground">
            Payment: {order.paymentLabel} (simulated — no money was charged)
          </p>
        </CardContent>
      </Card>

      <Button variant="outline" className="w-full" onClick={() => go("home")}>
        Back to Home
      </Button>
    </div>
  );
}
