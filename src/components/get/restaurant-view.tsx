"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Bike, Clock, MapPin, Plus, Star, Ticket } from "lucide-react";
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
import { Badge } from "@/components/ui/badge";
import { VOUCHER_LABEL, type MenuItem, type Restaurant } from "@/lib/data";
import { peso } from "@/lib/order";
import { useGetStore } from "@/lib/store";
import { toast } from "@/hooks/use-toast";
import { fadeUp, staggerContainer } from "@/components/get/motion-presets";

function MenuSectionBlock({
  restaurant,
  section,
  onAdd,
}: {
  restaurant: Restaurant;
  section: Restaurant["sections"][number];
  onAdd: (item: MenuItem) => void;
}) {
  return (
    <section id={`section-${section.id}`} className="scroll-mt-32">
      <h2 className="mb-3 text-lg font-bold">{section.title}</h2>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        className="space-y-3"
      >
        {section.items.map((item) => (
          <motion.article
            key={item.id}
            variants={fadeUp}
            className="flex items-stretch justify-between gap-4 rounded-xl border bg-card p-4 transition-shadow hover:shadow-sm"
          >
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-medium">{item.name}</h3>
                {item.popular && <Badge className="bg-primary text-primary-foreground">Popular</Badge>}
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{item.description}</p>
              <p className="mt-2 font-semibold">{peso(item.price)}</p>
            </div>
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg md:h-28 md:w-28">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="112px"
                className="object-cover"
              />
              <motion.button
                onClick={() => onAdd(item)}
                whileTap={{ scale: 0.85 }}
                whileHover={{ scale: 1.08 }}
                aria-label={`Add ${item.name} to cart`}
                className="absolute bottom-1.5 right-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Plus className="h-5 w-5" />
              </motion.button>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

export function RestaurantView({ restaurant }: { restaurant: Restaurant }) {
  const cart = useGetStore((s) => s.cart);
  const cartRestaurantId = useGetStore((s) => s.cartRestaurantId);
  const cartRestaurantName = useGetStore((s) => s.cartRestaurantName);
  const addToCart = useGetStore((s) => s.addToCart);
  const clearCart = useGetStore((s) => s.clearCart);

  const [pendingItem, setPendingItem] = useState<MenuItem | null>(null);
  const hasOtherRestaurantCart = cartRestaurantId !== restaurant.id && cart.length > 0;

  const handleAdd = (item: MenuItem) => {
    if (hasOtherRestaurantCart) {
      setPendingItem(item);
      return;
    }
    addToCart(restaurant.id, restaurant.name, item, false);
    toast({ title: "Added to cart", description: `${item.name} — ${peso(item.price)}` });
  };

  const confirmReplace = () => {
    if (pendingItem) {
      clearCart();
      addToCart(restaurant.id, restaurant.name, pendingItem, true);
      toast({
        title: "Started a new cart",
        description: `${pendingItem.name} — ${peso(pendingItem.price)}`,
      });
      setPendingItem(null);
    }
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(`section-${sectionId}`)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-4 pb-28">
      <motion.div
        initial={{ scale: 1.04, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative h-44 overflow-hidden rounded-2xl md:h-64"
      >
        <Image
          src={restaurant.cover}
          alt={`${restaurant.name} cover photo`}
          fill
          sizes="(max-width: 768px) 100vw, 896px"
          className="object-cover"
        />
      </motion.div>

      <div className="mt-4 space-y-2">
        <h1 className="text-2xl font-bold">{restaurant.name}</h1>
        <div className="flex flex-wrap gap-2">
          {restaurant.cuisines.map((c) => (
            <Badge key={c} variant="secondary">
              {c}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
            <span className="font-semibold text-foreground">{restaurant.rating.toFixed(1)}</span>
            ({restaurant.reviewCount.toLocaleString("en-US")})
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {restaurant.etaMin}-{restaurant.etaMax} min
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {restaurant.distanceKm} km
          </span>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          <span className="flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1.5 text-sm">
            <Bike className="h-4 w-4 text-primary" aria-hidden="true" />
            {restaurant.freeDelivery ? (
              <span className="font-semibold text-primary">Free delivery</span>
            ) : (
              `${peso(restaurant.deliveryFee)} delivery fee`
            )}
          </span>
          <span className="flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-sm text-accent-foreground">
            <Ticket className="h-4 w-4" aria-hidden="true" />
            {VOUCHER_LABEL}
          </span>
        </div>
        <p className="pt-1 text-sm text-muted-foreground">{restaurant.address}</p>
      </div>

      <nav
        aria-label="Menu sections"
        className="sticky top-[104px] z-30 -mx-4 mt-6 border-b bg-background/95 px-4 py-2 backdrop-blur"
      >
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {restaurant.sections.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollToSection(s.id)}
              className="shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {s.title}
            </button>
          ))}
        </div>
      </nav>

      <div className="mt-6 space-y-8">
        {restaurant.sections.map((s) => (
          <MenuSectionBlock key={s.id} restaurant={restaurant} section={s} onAdd={handleAdd} />
        ))}
      </div>

      <AlertDialog open={pendingItem !== null} onOpenChange={(open) => !open && setPendingItem(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Start a new cart?</AlertDialogTitle>
            <AlertDialogDescription>
              Your cart has items from {cartRestaurantName ?? "another restaurant"}. Adding{" "}
              {pendingItem?.name} from {restaurant.name} will clear it.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep current cart</AlertDialogCancel>
            <AlertDialogAction onClick={confirmReplace}>Start new cart</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
