"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Banknote,
  CreditCard,
  Gamepad2,
  Loader2,
  MapPin,
  MapPinPlus,
  Minus,
  Plus,
  Smartphone,
  Ticket,
  Trash2,
  Wallet,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { AddressDialog } from "@/components/get/address-dialog";
import { geocodeAddress } from "@/components/get/map-picker";
import { VOUCHER_LABEL, type Restaurant } from "@/lib/data";
import { createOrder, peso } from "@/lib/order";
import { selectActiveAddress, useGetStore, type PaymentMethod } from "@/lib/store";
import { toast } from "@/hooks/use-toast";
import { fadeUp, staggerContainer } from "@/components/get/motion-presets";

const PAYMENTS: { key: PaymentMethod; label: string; description: string; icon: typeof Banknote }[] = [
  {
    key: "cash",
    label: "Cash on Delivery",
    description: "Simulated — nobody will collect real cash from you.",
    icon: Banknote,
  },
  {
    key: "gcash",
    label: "GCash (demo)",
    description: "Mock GCash checkout — no wallet is charged.",
    icon: Smartphone,
  },
  {
    key: "card",
    label: "Credit / Debit Card (demo)",
    description: "Mock flow — card details are never collected.",
    icon: CreditCard,
  },
];

export function CheckoutView({ restaurant }: { restaurant: Restaurant }) {
  const cart = useGetStore((s) => s.cart);
  const addresses = useGetStore((s) => s.addresses);
  const activeAddress = useGetStore(selectActiveAddress);
  const setActiveAddress = useGetStore((s) => s.setActiveAddress);
  const removeAddress = useGetStore((s) => s.removeAddress);
  const updateAddressCoords = useGetStore((s) => s.updateAddressCoords);
  const payment = useGetStore((s) => s.payment);
  const setPayment = useGetStore((s) => s.setPayment);
  const useVoucher = useGetStore((s) => s.useVoucher);
  const setUseVoucher = useGetStore((s) => s.setUseVoucher);
  const incItem = useGetStore((s) => s.incItem);
  const decItem = useGetStore((s) => s.decItem);
  const addOrder = useGetStore((s) => s.addOrder);
  const go = useGetStore((s) => s.go);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [payConfirmOpen, setPayConfirmOpen] = useState(false);
  const [placing, setPlacing] = useState(false);

  const subtotal = useMemo(() => cart.reduce((sum, l) => sum + l.qty * l.price, 0), [cart]);
  const discount = useVoucher ? Math.min(Math.round(subtotal * 0.2), 100) : 0;
  const total = Math.max(0, subtotal + restaurant.deliveryFee - discount);

  const canPlace = cart.length > 0 && activeAddress.address.trim().length > 0 && !placing;

  const placeOrder = async () => {
    if (!canPlace) return;
    setPlacing(true);
    try {
      // Resolve map coordinates for the selected address. Text-only addresses
      // are geocoded once via OpenStreetMap (with retries); if that still
      // fails we leave the pin empty so tracking shows the schematic route
      // instead of silently teleporting the rider to the branch city.
      let lat = activeAddress.lat;
      let lng = activeAddress.lng;
      if (typeof lat !== "number" || typeof lng !== "number") {
        const geo = await geocodeAddress(activeAddress.address);
        if (geo) {
          lat = geo.lat;
          lng = geo.lng;
          updateAddressCoords(activeAddress.id, geo.lat, geo.lng);
        } else {
          lat = null;
          lng = null;
          toast({
            title: "Address not found on the map",
            description:
              "We couldn't locate it right now, so tracking shows a simplified route. Pin it on the map for the live view.",
          });
        }
      }
      // The app is a static export, so the order is built entirely in the
      // browser and kept in the persisted store. No server involved.
      const order = createOrder({
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        items: cart.map((l) => ({ name: l.name, qty: l.qty, price: l.price })),
        subtotal,
        deliveryFee: restaurant.deliveryFee,
        discount,
        total,
        payment,
        address: activeAddress.address,
        lat,
        lng,
      });
      // Brief simulated "sending to restaurant" pause so the placing
      // spinner is visible, matching the original demo pacing.
      await new Promise((r) => setTimeout(r, 600));
      addOrder(order);
      toast({
        title: "Order placed (simulated)",
        description: "Track your pretend rider live. No real food, no real charges.",
      });
      go("tracking");
    } catch {
      toast({
        title: "Could not place order",
        description: "Something went wrong locally. Please try again.",
        variant: "destructive",
      });
    } finally {
      setPlacing(false);
    }
  };

  const handlePlaceClick = () => {
    if (!canPlace) return;
    if (payment === "cash") {
      void placeOrder();
    } else {
      setPayConfirmOpen(true);
    }
  };

  // Leave checkout if the cart is emptied while this view is active.
  // (Checked against the current view because AnimatePresence keeps this
  // component mounted briefly during exit animations after an order.)
  const view = useGetStore((s) => s.view);
  useEffect(() => {
    if (cart.length === 0 && view === "checkout") go("home");
  }, [cart.length, view, go]);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="mx-auto w-full max-w-2xl space-y-4 px-4 py-6 pb-28"
    >
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              Delivery address
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={activeAddress.id}
              onValueChange={(value) => setActiveAddress(value)}
              className="space-y-2"
            >
              {addresses.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center gap-2 rounded-lg border p-3 has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-accent/50"
                >
                  <RadioGroupItem id={`addr-${a.id}`} value={a.id} />
                  <Label
                    htmlFor={`addr-${a.id}`}
                    className="min-w-0 flex-1 cursor-pointer"
                  >
                    <span className="block text-sm font-semibold">{a.label}</span>
                    <span className="block truncate text-sm text-muted-foreground">{a.address}</span>
                  </Label>
                  {addresses.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                      onClick={() => removeAddress(a.id)}
                      aria-label={`Delete saved address ${a.label}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </RadioGroup>
            <Button
              variant="outline"
              className="mt-3 w-full border-dashed"
              onClick={() => setDialogOpen(true)}
            >
              <MapPinPlus className="mr-2 h-4 w-4 text-primary" aria-hidden="true" />
              Add address on the map
            </Button>
            <p className="mt-2 text-xs text-muted-foreground">
              Addresses are saved in your browser only. The map is real (OpenStreetMap), but delivery is
              simulated — no rider will actually visit.
            </p>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Wallet className="h-4 w-4 text-primary" aria-hidden="true" />
              Payment method
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={payment}
              onValueChange={(value) => setPayment(value as PaymentMethod)}
              className="space-y-2"
            >
              {PAYMENTS.map((p) => {
                const Icon = p.icon;
                return (
                  <Label
                    key={p.key}
                    htmlFor={`pay-${p.key}`}
                    className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-accent/50"
                  >
                    <RadioGroupItem id={`pay-${p.key}`} value={p.key} />
                    <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    <span>
                      <span className="block text-sm font-semibold">{p.label}</span>
                      <span className="block text-sm text-muted-foreground">{p.description}</span>
                    </span>
                  </Label>
                );
              })}
            </RadioGroup>
            <p className="mt-2 text-xs text-muted-foreground">
              Simulator notice: all payment methods are mock flows. No money moves, no cards are read.
            </p>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Your order — {restaurant.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {cart.map((line) => (
              <div key={line.itemId} className="flex items-center gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                  <Image src={line.image} alt={line.name} fill sizes="56px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{line.name}</p>
                  <p className="text-sm text-muted-foreground">{peso(line.price)}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => decItem(line.itemId)}
                    aria-label={`Remove one ${line.name}`}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-6 text-center text-sm font-semibold" aria-live="polite">
                    {line.qty}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => incItem(line.itemId)}
                    aria-label={`Add one ${line.name}`}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
            <Separator />
            <div className="flex items-center justify-between gap-3 rounded-lg bg-accent/50 p-3">
              <div className="flex items-center gap-2">
                <Ticket className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="text-sm font-medium">{VOUCHER_LABEL}</span>
              </div>
              <Switch
                checked={useVoucher}
                onCheckedChange={setUseVoucher}
                aria-label="Apply voucher"
              />
            </div>
            <Separator />
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd>{peso(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Delivery fee</dt>
                <dd>
                  {restaurant.freeDelivery ? (
                    <span className="font-semibold text-primary">FREE</span>
                  ) : (
                    peso(restaurant.deliveryFee)
                  )}
                </dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-primary">
                  <dt>Voucher discount</dt>
                  <dd>-{peso(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between border-t pt-2 text-base font-bold">
                <dt>Total (simulated)</dt>
                <dd>{peso(total)}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Button
          size="lg"
          className="h-12 w-full text-base"
          disabled={!canPlace}
          onClick={handlePlaceClick}
        >
          {placing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
              Placing order...
            </>
          ) : (
            `Place order — ${peso(total)}`
          )}
        </Button>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          By placing this simulated order you accept the demo{" "}
          <button className="underline underline-offset-2 hover:text-primary" onClick={() => go("terms")}>
            Terms &amp; Conditions
          </button>{" "}
          — nothing real will happen, we promise.
        </p>
      </motion.div>

      {/* Mock payment confirmation (GCash / card flows) */}
      <AlertDialog open={payConfirmOpen} onOpenChange={setPayConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <span className="mx-auto mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Gamepad2 className="h-6 w-6 text-primary" aria-hidden="true" />
            </span>
            <AlertDialogTitle className="text-center">
              {payment === "gcash" ? "Mock GCash checkout" : "Mock card checkout"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              This is a simulator. You are &ldquo;paying&rdquo; {peso(total)} with{" "}
              {payment === "gcash" ? "fake GCash credits" : "fake card credits"} — nothing will be
              charged, ever.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setPayConfirmOpen(false);
                void placeOrder();
              }}
            >
              Approve payment
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AddressDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </motion.div>
  );
}
