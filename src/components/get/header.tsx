"use client";

import { ChevronLeft, MapPin, Search, ShoppingBag, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/get/logo";
import { useGetStore } from "@/lib/store";
import { toast } from "@/hooks/use-toast";

interface HeaderProps {
  title?: string;
  onBack?: () => void;
}

export function Header({ title, onBack }: HeaderProps) {
  const view = useGetStore((s) => s.view);
  const searchQuery = useGetStore((s) => s.searchQuery);
  const setSearchQuery = useGetStore((s) => s.setSearchQuery);
  const go = useGetStore((s) => s.go);
  const openOrder = useGetStore((s) => s.openOrder);
  const cartCount = useGetStore((s) => s.cart.reduce((sum, l) => sum + l.qty, 0));
  const address = useGetStore((s) => s.address);
  const activeOrderId = useGetStore((s) => s.activeOrderId);
  const orders = useGetStore((s) => s.orders);

  const activeOrder =
    view !== "tracking" && activeOrderId
      ? orders.find((o) => o.id === activeOrderId)
      : undefined;

  const shortAddress = address.split(",")[0];

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3">
        {onBack ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            aria-label="Go back"
            className="shrink-0"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
        ) : (
          <Logo onClick={() => go("home")} />
        )}

        {title ? (
          <h1 className="truncate text-lg font-bold">{title}</h1>
        ) : (
          <button
            onClick={() =>
              toast({
                title: "Delivery address",
                description: "You can change your delivery address at checkout.",
              })
            }
            className="hidden min-w-0 flex-1 items-center gap-1.5 text-left md:flex"
            aria-label="Current delivery address"
          >
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <span className="truncate text-sm text-muted-foreground">
              Deliver to <span className="font-semibold text-foreground">{shortAddress}</span>
            </span>
          </button>
        )}

        <div className="ml-auto flex items-center gap-2">
          {activeOrder && (
            <Badge
              className="hidden cursor-pointer sm:inline-flex"
              onClick={() => openOrder(activeOrder.id)}
            >
              Tracking
            </Badge>
          )}
          <Button
            variant="outline"
            size="icon"
            className="relative"
            aria-label={`Cart with ${cartCount} items`}
            onClick={() => {
              if (cartCount > 0) {
                go("checkout");
              } else {
                toast({
                  title: "Your cart is empty",
                  description: "Add items from a restaurant first.",
                });
              }
            }}
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                {cartCount}
              </span>
            )}
          </Button>
        </div>
      </div>

      {view === "home" && (
        <div className="mx-auto w-full max-w-6xl px-4 pb-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search restaurants or cuisines..."
              aria-label="Search restaurants"
              className="h-11 pl-9 pr-9"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
