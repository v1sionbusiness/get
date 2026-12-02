"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Banknote,
  CreditCard,
  Loader2,
  MapPin,
  Minus,
  Plus,
  Smartphone,
  Ticket,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { VOUCHER_LABEL, type Restaurant } from "@/lib/data";
import { peso } from "@/lib/order";
import { useGetStore, type PaymentMethod } from "@/lib/store";
import { toast } from "@/hooks/use-toast";

const PRESET_ADDRESSES = [
  { key: "home", label: "Home", value: "123 Rizal St, Poblacion, Makati City" },
  { key: "work", label: "Work", value: "Unit 8B, The Rise, Makati City" },
  { key: "aunt", label: "Aunt's place", value: "12 Katipunan Ave, Quezon City" },
];

const PAYMENTS: { key: PaymentMethod; label: string; description: string; icon: typeof Banknote }[] = [
  {
    key: "cash",
    label: "Cash on Delivery",
    description: "Pay your rider in cash when the food arrives.",
    icon: Banknote,
  },
  {
    key: "gcash",
    label: "GCash",
    description: "Pay instantly with your GCash wallet.",
    icon: Smartphone,
  },
  {
    key: "card",
    label: "Credit / Debit Card",
    description: "Visa, Mastercard, or JCB.",
    icon: CreditCard,
  },
];

export function CheckoutView({ restaurant }: { restaurant: Restaurant }) {
  const cart = useGetStore((s) => s.cart);
  const address = useGetStore((s) => s.address);
  const setAddress = useGetStore((s) => s.setAddress);
  const payment = useGetStore((s) => s.payment);
  const setPayment = useGetStore((s) => s.setPayment);
  const useVoucher = useGetStore((s) => s.useVoucher);
  const setUseVoucher = useGetStore((s) => s.setUseVoucher);
  const incItem = useGetStore((s) => s.incItem);
  const decItem = useGetStore((s) => s.decItem);
  const addOrder = useGetStore((s) => s.addOrder);
  const go = useGetStore((s) => s.go);

  const [addressKey, setAddressKey] = useState<string>(() => {
    const preset = PRESET_ADDRESSES.find((p) => p.value === address);
    return preset ? preset.key : "custom";
  });
  const [customAddress, setCustomAddress] = useState<string>(() =>
    PRESET_ADDRESSES.some((p) => p.value === address) ? "" : address
  );
  const [placing, setPlacing] = useState(false);

  const subtotal = useMemo(() => cart.reduce((sum, l) => sum + l.qty * l.price, 0), [cart]);
  const discount = useVoucher ? Math.min(Math.round(subtotal * 0.2), 100) : 0;
  const total = Math.max(0, subtotal + restaurant.deliveryFee - discount);

  const finalAddress = addressKey === "custom" ? customAddress.trim() : PRESET_ADDRESSES.find((p) => p.key === addressKey)?.value ?? "";

  const canPlace = cart.length > 0 && finalAddress.length > 0 && !placing;

  const placeOrder = async () => {
    if (!canPlace) return;
    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantId: restaurant.id,
          restaurantName: restaurant.name,
          items: cart.map((l) => ({ name: l.name, qty: l.qty, price: l.price })),
          subtotal,
          deliveryFee: restaurant.deliveryFee,
          discount,
          total,
          payment,
          address: finalAddress,
        }),
      });
      if (!res.ok) throw new Error("Order failed");
      const data = (await res.json()) as { order: Parameters<typeof addOrder>[0] };
      addOrder(data.order);
      toast({ title: "Order placed", description: "Your food is on its way. Track it live." });
      go("tracking");
    } catch {
      toast({
        title: "Could not place order",
        description: "Please check your connection and try again.",
        variant: "destructive",
      });
    } finally {
      setPlacing(false);
    }
  };

  // Leave checkout automatically if the cart becomes empty.
  useEffect(() => {
    if (cart.length === 0) go("home");
  }, [cart.length, go]);

  return (
    <div className="mx-auto w-full max-w-2xl space-y-4 px-4 py-6 pb-28">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            Delivery address
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={addressKey}
            onValueChange={(value) => {
              setAddressKey(value);
              if (value !== "custom") {
                const preset = PRESET_ADDRESSES.find((p) => p.key === value);
                if (preset) setAddress(preset.value);
              }
            }}
            className="space-y-2"
          >
            {PRESET_ADDRESSES.map((p) => (
              <Label
                key={p.key}
                htmlFor={`addr-${p.key}`}
                className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-accent/50"
              >
                <RadioGroupItem id={`addr-${p.key}`} value={p.key} />
                <span>
                  <span className="block text-sm font-semibold">{p.label}</span>
                  <span className="block text-sm text-muted-foreground">{p.value}</span>
                </span>
              </Label>
            ))}
            <Label
              htmlFor="addr-custom"
              className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-accent/50"
            >
              <RadioGroupItem id="addr-custom" value="custom" />
              <span className="text-sm font-semibold">Custom address</span>
            </Label>
          </RadioGroup>
          {addressKey === "custom" && (
            <Input
              value={customAddress}
              onChange={(e) => {
                setCustomAddress(e.target.value);
                setAddress(e.target.value);
              }}
              placeholder="House number, street, city..."
              className="mt-2"
              aria-label="Custom delivery address"
            />
          )}
        </CardContent>
      </Card>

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
        </CardContent>
      </Card>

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
              <dt>Total</dt>
              <dd>{peso(total)}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      <Button
        size="lg"
        className="h-12 w-full text-base"
        disabled={!canPlace}
        onClick={placeOrder}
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
    </div>
  );
}
