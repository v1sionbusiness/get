"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { AlertTriangle, Bike, Clock, MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { asset, categories, type Restaurant } from "@/lib/data";
import { peso } from "@/lib/order";
import { useGetStore } from "@/lib/store";
import { fadeUp, staggerContainer } from "@/components/get/motion-presets";

function PromoCard({
  image,
  title,
  subtitle,
  onClick,
}: {
  image: string;
  title: string;
  subtitle: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="relative h-40 w-72 shrink-0 snap-start overflow-hidden rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:w-96"
      aria-label={`${title} — ${subtitle}`}
    >
      <Image src={image} alt={title} fill sizes="(max-width: 768px) 80vw, 384px" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-sm opacity-90">{subtitle}</p>
      </div>
    </motion.button>
  );
}

function RestaurantCard({ restaurant, featured = false }: { restaurant: Restaurant; featured?: boolean }) {
  const openRestaurant = useGetStore((s) => s.openRestaurant);

  return (
    <motion.button
      onClick={() => openRestaurant(restaurant.id)}
      variants={fadeUp}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group overflow-hidden rounded-xl border bg-card text-left shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`Open ${restaurant.name}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={restaurant.cover}
          alt={`${restaurant.name} food photo`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {restaurant.promo && (
          <Badge className="absolute left-2 top-2 bg-primary text-primary-foreground">
            {restaurant.promo}
          </Badge>
        )}
        {restaurant.isNew && (
          <Badge className="absolute right-2 top-2" variant="secondary">
            New
          </Badge>
        )}
        {featured && (
          <Badge className="absolute bottom-2 left-2 border bg-background/90 text-foreground" variant="outline">
            Featured
          </Badge>
        )}
      </div>
      <div className="space-y-1 p-4">
        <h3 className="truncate font-semibold">{restaurant.name}</h3>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
          <span className="font-semibold text-foreground">{restaurant.rating.toFixed(1)}</span>
          <span>({restaurant.reviewCount.toLocaleString("en-US")})</span>
          <span aria-hidden="true">•</span>
          {restaurant.cuisines[0]}
        </p>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" aria-hidden="true" />
          {restaurant.etaMin}-{restaurant.etaMax} min
          <span aria-hidden="true">•</span>
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {restaurant.distanceKm} km
        </p>
        <p className="flex items-center gap-1 text-sm">
          <Bike className="h-4 w-4 text-primary" aria-hidden="true" />
          {restaurant.freeDelivery ? (
            <span className="font-semibold text-primary">Free delivery</span>
          ) : (
            <span className="text-muted-foreground">{peso(restaurant.deliveryFee)} delivery fee</span>
          )}
        </p>
      </div>
    </motion.button>
  );
}

function HomeSkeleton() {
  return (
    <div className="space-y-8">
      <div className="flex gap-4 overflow-hidden">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-40 w-72 shrink-0 rounded-2xl md:w-96" />
        ))}
      </div>
      <div>
        <Skeleton className="h-6 w-56" />
        <div className="mt-4 flex gap-6 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex shrink-0 flex-col items-center gap-2">
              <Skeleton className="h-16 w-16 rounded-full" />
              <Skeleton className="h-3 w-14" />
            </div>
          ))}
        </div>
      </div>
      <div>
        <Skeleton className="h-7 w-64" />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-xl border">
              <Skeleton className="aspect-[4/3] rounded-none" />
              <div className="space-y-2 p-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const promos = [
  {
    image: asset("/images/food/chicken-bucket.png"),
    title: "8-pc Chickenjoy Bucket ₱749",
    subtitle: "Jollibee — family size, simulated money only",
    restaurantId: "jollibee",
  },
  {
    image: asset("/images/food/burger-double.png"),
    title: "Big Mac ₱199, all day",
    subtitle: "McDonald's — cravings on the house",
    restaurantId: "mcdonalds",
  },
  {
    image: asset("/images/food/chicken-sandwich.png"),
    title: "Famous Chicken Sandwich ₱165",
    subtitle: "Popeyes — crispy, spicy, pretend",
    restaurantId: "popeyes",
  },
  {
    image: asset("/images/food/pizza-pan.png"),
    title: "Personal Pan Pizza from ₱199",
    subtitle: "Pizza Hut — pan-tastic demo deals",
    restaurantId: "pizza-hut",
  },
];

export function HomeView({
  restaurants,
  loading,
  error,
  onRetry,
}: {
  restaurants: Restaurant[];
  loading: boolean;
  error: boolean;
  onRetry: () => void;
}) {
  const searchQuery = useGetStore((s) => s.searchQuery);
  const openRestaurant = useGetStore((s) => s.openRestaurant);
  const [activeCategory, setActiveCategory] = useState("all");

  const featured = restaurants.filter((r) => r.featured);

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return restaurants.filter((r) => {
      const matchesCategory = activeCategory === "all" || r.category === activeCategory;
      const matchesQuery =
        !query ||
        r.name.toLowerCase().includes(query) ||
        r.cuisines.some((c) => c.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [restaurants, activeCategory, searchQuery]);

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-6">
        <HomeSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-20 text-center">
        <AlertTriangle className="h-10 w-10 text-destructive" aria-hidden="true" />
        <div>
          <h2 className="text-lg font-bold">Could not load restaurants</h2>
          <p className="text-sm text-muted-foreground">
            Something went wrong while fetching the restaurant list.
          </p>
        </div>
        <Button onClick={onRetry}>Try again</Button>
      </div>
    );
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="mx-auto w-full max-w-6xl space-y-8 px-4 py-6"
    >
      <motion.section variants={fadeUp} aria-label="Promotions" className="flex snap-x gap-4 overflow-x-auto pb-2 no-scrollbar">
        {promos.map((p) => (
          <PromoCard
            key={p.title}
            image={p.image}
            title={p.title}
            subtitle={p.subtitle}
            onClick={() => openRestaurant(p.restaurantId)}
          />
        ))}
      </motion.section>

      <motion.section variants={fadeUp} aria-label="Food categories">
        <div className="flex gap-6 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => (
            <motion.button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              whileTap={{ scale: 0.92 }}
              className="flex shrink-0 flex-col items-center gap-2 focus-visible:outline-none"
              aria-pressed={activeCategory === cat.key}
            >
              <span
                className={`relative block h-16 w-16 overflow-hidden rounded-full border-2 transition-colors ${
                  activeCategory === cat.key ? "border-primary" : "border-transparent"
                }`}
              >
                <Image
                  src={cat.image}
                  alt={`${cat.label} category`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </span>
              <span
                className={`text-xs font-medium ${
                  activeCategory === cat.key ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {cat.label}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.section>

      {featured.length > 0 && !searchQuery && (
        <motion.section variants={fadeUp} aria-label="Featured deals">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-bold">Featured deals</h2>
          </div>
          <div className="mt-4 flex gap-4 overflow-x-auto pb-2 no-scrollbar">
            {featured.map((r) => (
              <div key={r.id} className="w-64 shrink-0">
                <RestaurantCard restaurant={r} featured />
              </div>
            ))}
          </div>
        </motion.section>
      )}

      <motion.section variants={fadeUp} aria-label="Restaurants near you">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-bold">
            {searchQuery ? `Results for "${searchQuery}"` : "Restaurants near you"}
          </h2>
          <span className="text-sm text-muted-foreground">{filtered.length} places</span>
        </div>
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg font-semibold">No restaurants found</p>
            <p className="text-sm text-muted-foreground">
              Try a different search term or category.
            </p>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </motion.div>
        )}
      </motion.section>
    </motion.div>
  );
}
