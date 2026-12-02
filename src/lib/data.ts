export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  popular?: boolean;
}

export interface MenuSection {
  id: string;
  title: string;
  items: MenuItem[];
}

export interface Restaurant {
  id: string;
  name: string;
  cuisines: string[];
  category: string;
  rating: number;
  reviewCount: number;
  etaMin: number;
  etaMax: number;
  distanceKm: number;
  deliveryFee: number;
  freeDelivery: boolean;
  promo?: string;
  featured?: boolean;
  isNew?: boolean;
  address: string;
  cover: string;
  sections: MenuSection[];
}

export interface Category {
  key: string;
  label: string;
  image: string;
}

export const VOUCHER_LABEL = "GET voucher: 20% off (up to ₱100)";

export const categories: Category[] = [
  { key: "all", label: "All", image: "/images/filipino-1.jpg" },
  { key: "chicken", label: "Fried Chicken", image: "/images/chicken-1.jpg" },
  { key: "burger", label: "Burgers", image: "/images/burger-1.jpg" },
  { key: "pizza", label: "Pizza", image: "/images/pizza-1.jpg" },
  { key: "sushi", label: "Japanese", image: "/images/sushi-1.jpg" },
  { key: "filipino", label: "Filipino", image: "/images/filipino-1.jpg" },
  { key: "coffee", label: "Coffee", image: "/images/coffee-1.jpg" },
  { key: "dessert", label: "Desserts", image: "/images/dessert-1.jpg" },
  { key: "noodles", label: "Noodles", image: "/images/noodles-1.jpg" },
  { key: "rice", label: "Rice Meals", image: "/images/rice-1.jpg" },
  { key: "milktea", label: "Milk Tea", image: "/images/milktea-1.jpg" },
];

const img = (key: string, n: number) => `/images/${key}-${n}.jpg`;

export const restaurants: Restaurant[] = [
  {
    id: "kuya-chiks",
    name: "Kuya Chik's Chicken House",
    cuisines: ["Fried Chicken", "Fast Food"],
    category: "chicken",
    rating: 4.8,
    reviewCount: 2140,
    etaMin: 20,
    etaMax: 30,
    distanceKm: 1.4,
    deliveryFee: 39,
    freeDelivery: false,
    promo: "Free delivery over ₱500",
    featured: true,
    address: "78 Jupiter St, Bel-Air, Makati City",
    cover: img("chicken", 1),
    sections: [
      {
        id: "bestsellers",
        title: "Bestsellers",
        items: [
          { id: "kc-bucket", name: "8-pc Chicken Bucket", description: "Eight pieces of our signature crispy fried chicken. Good for 3-4.", price: 549, image: img("chicken", 1), popular: true },
          { id: "kc-2pc", name: "2-pc Chicken with Rice", description: "Two pieces of crispy chicken with steamed rice and gravy.", price: 149, image: img("chicken", 2), popular: true },
          { id: "kc-wings", name: "6-pc Spicy Chicken Wings", description: "Tossed in our house-made spicy glaze. Extra napkins included.", price: 289, image: img("chicken", 4) },
        ],
      },
      {
        id: "combos",
        title: "Combos & Sandwiches",
        items: [
          { id: "kc-feast", name: "Family Feast Combo", description: "8-pc chicken, 4 rice, mashed potato and coleslaw.", price: 899, image: img("chicken", 5) },
          { id: "kc-tenders", name: "5-pc Chicken Tenders", description: "Hand-breaded tenders with honey mustard dip.", price: 249, image: img("chicken", 3) },
          { id: "kc-sandwich", name: "Crispy Chicken Sandwich", description: "Crispy fillet, pickles and mayo on a toasted bun.", price: 169, image: img("chicken", 6) },
        ],
      },
    ],
  },
  {
    id: "burger-junction",
    name: "Burger Junction",
    cuisines: ["Burgers", "Fast Food", "American"],
    category: "burger",
    rating: 4.7,
    reviewCount: 1580,
    etaMin: 15,
    etaMax: 25,
    distanceKm: 0.9,
    deliveryFee: 0,
    freeDelivery: true,
    promo: "Free delivery this week",
    featured: true,
    address: "Bonifacio High Street, Taguig City",
    cover: img("burger", 1),
    sections: [
      {
        id: "bestsellers",
        title: "Bestsellers",
        items: [
          { id: "bj-classic", name: "Classic Cheeseburger", description: "Juicy beef patty, cheddar, lettuce, tomato and our secret sauce.", price: 159, image: img("burger", 1), popular: true },
          { id: "bj-smash", name: "Double Smash Burger", description: "Two smashed patties with double cheese and caramelized onions.", price: 259, image: img("burger", 2), popular: true },
          { id: "bj-bacon", name: "Bacon Mushroom Melt", description: "Beef patty topped with bacon, sauteed mushrooms and melted cheese.", price: 219, image: img("burger", 3) },
        ],
      },
      {
        id: "sides",
        title: "Sides & Combos",
        items: [
          { id: "bj-fries", name: "Crispy Fries (Large)", description: "Golden fries lightly salted. Best eaten straight from the bag.", price: 99, image: img("burger", 4) },
          { id: "bj-combo", name: "Junction Meal Combo", description: "Cheeseburger, large fries and a drink.", price: 299, image: img("burger", 5) },
          { id: "bj-deluxe", name: "Junction Deluxe Burger", description: "Double patties, egg, cheese and house BBQ sauce.", price: 199, image: img("burger", 6) },
        ],
      },
    ],
  },
  {
    id: "napoli-pizza",
    name: "Napoli Wood-Fired Pizza",
    cuisines: ["Pizza", "Italian", "Western"],
    category: "pizza",
    rating: 4.9,
    reviewCount: 3120,
    etaMin: 25,
    etaMax: 40,
    distanceKm: 2.6,
    deliveryFee: 49,
    freeDelivery: false,
    promo: "Buy 1 Get 1 every Tuesday",
    featured: true,
    address: "Poblacion, Makati City",
    cover: img("pizza", 1),
    sections: [
      {
        id: "bestsellers",
        title: "Bestsellers",
        items: [
          { id: "np-pepperoni", name: 'Pepperoni Classica 10"', description: "Wood-fired pizza loaded with pepperoni and mozzarella.", price: 449, image: img("pizza", 1), popular: true },
          { id: "np-meat", name: 'Meat Lovers 12"', description: "Ham, bacon, pepperoni, sausage and extra cheese.", price: 599, image: img("pizza", 4) },
          { id: "np-hawaiian", name: 'Hawaiian Overload 10"', description: "Ham and double pineapple on our classic dough.", price: 469, image: img("pizza", 3) },
        ],
      },
      {
        id: "classic",
        title: "Classic & Sides",
        items: [
          { id: "np-margherita", name: 'Margherita 10"', description: "San Marzano tomato, fresh mozzarella and basil.", price: 399, image: img("pizza", 2) },
          { id: "np-garlic", name: "Garlic Cheesy Bread", description: "Freshly baked bread with garlic butter and melted cheese.", price: 169, image: img("pizza", 5) },
          { id: "np-formaggi", name: 'Quattro Formaggi 10"', description: "Mozzarella, gorgonzola, fontina and parmesan.", price: 479, image: img("pizza", 6) },
        ],
      },
    ],
  },
  {
    id: "sakura-sushi",
    name: "Sakura Sushi House",
    cuisines: ["Japanese", "Sushi", "Asian"],
    category: "sushi",
    rating: 4.8,
    reviewCount: 1870,
    etaMin: 30,
    etaMax: 45,
    distanceKm: 3.2,
    deliveryFee: 59,
    freeDelivery: false,
    isNew: true,
    address: "Little Tokyo, Makati City",
    cover: img("sushi", 1),
    sections: [
      {
        id: "rolls",
        title: "Signature Rolls",
        items: [
          { id: "ss-salmon", name: "Salmon Aburi Roll 8pc", description: "Torched salmon, mayo drizzle and spring onion.", price: 380, image: img("sushi", 1), popular: true },
          { id: "ss-california", name: "California Maki 8pc", description: "Crab stick, cucumber, avocado and tobiko.", price: 260, image: img("sushi", 2), popular: true },
          { id: "ss-ebi", name: "Ebi Tempura Roll", description: "Crispy shrimp tempura rolled with sushi rice.", price: 340, image: img("sushi", 4) },
        ],
      },
      {
        id: "bowls",
        title: "Bowls & Platters",
        items: [
          { id: "ss-sashimi", name: "Sashimi Platter", description: "Chef's daily selection of fresh sashimi.", price: 580, image: img("sushi", 3) },
          { id: "ss-chirashi", name: "Chirashi Don", description: "Assorted sashimi over seasoned sushi rice.", price: 420, image: img("sushi", 5) },
          { id: "ss-set", name: "Mixed Sushi Set", description: "Nigiri and maki assortment with wasabi and soy.", price: 450, image: img("sushi", 6) },
        ],
      },
    ],
  },
  {
    id: "ate-litas",
    name: "Ate Lita's Lutong Bahay",
    cuisines: ["Filipino", "Asian", "Home-style"],
    category: "filipino",
    rating: 4.6,
    reviewCount: 920,
    etaMin: 20,
    etaMax: 30,
    distanceKm: 1.8,
    deliveryFee: 29,
    freeDelivery: false,
    promo: "Free delivery over ₱400",
    address: "Malate, Manila City",
    cover: img("filipino", 1),
    sections: [
      {
        id: "bahay",
        title: "Lutong Bahay",
        items: [
          { id: "al-adobo", name: "Chicken Adobo with Rice", description: "Slow-braised chicken in soy, vinegar and garlic.", price: 139, image: img("filipino", 1), popular: true },
          { id: "al-sinigang", name: "Sinigang na Baboy", description: "Pork in sour tamarind broth with vegetables.", price: 189, image: img("filipino", 2) },
          { id: "al-kare", name: "Kare-Kare Good for 2", description: "Oxtail in peanut sauce with bagoong.", price: 389, image: img("filipino", 5) },
        ],
      },
      {
        id: "silog",
        title: "Silog & Crunchy",
        items: [
          { id: "al-tapsi", name: "Tapsilog", description: "Beef tapa, garlic rice and sunny-side egg.", price: 159, image: img("filipino", 3), popular: true },
          { id: "al-lechon", name: "Lechon Kawali Plate", description: "Crispy pork belly with rice and lechon sauce.", price: 199, image: img("filipino", 4) },
          { id: "al-lumpia", name: "Lumpiang Shanghai 10pc", description: "Crunchy pork spring rolls with sweet chili dip.", price: 129, image: img("filipino", 6) },
        ],
      },
    ],
  },
  {
    id: "brew-coffee",
    name: "Brew Coffee Lab",
    cuisines: ["Coffee", "Drinks", "Cafe"],
    category: "coffee",
    rating: 4.7,
    reviewCount: 2450,
    etaMin: 15,
    etaMax: 25,
    distanceKm: 1.1,
    deliveryFee: 25,
    freeDelivery: false,
    featured: true,
    address: "Legaspi Village, Makati City",
    cover: img("coffee", 1),
    sections: [
      {
        id: "coffee",
        title: "Coffee",
        items: [
          { id: "bc-iced-latte", name: "Iced Caramel Latte", description: "Double espresso, milk and house caramel over ice.", price: 145, image: img("coffee", 1), popular: true },
          { id: "bc-spanish", name: "Spanish Latte", description: "Espresso, milk and condensed milk. Sweet and strong.", price: 140, image: img("coffee", 2) },
          { id: "bc-americano", name: "Hot Americano", description: "Two shots of espresso topped with hot water.", price: 110, image: img("coffee", 3) },
        ],
      },
      {
        id: "special",
        title: "Cold & Special",
        items: [
          { id: "bc-coldbrew", name: "Cold Brew Bottle", description: "Steeped 18 hours. Smooth, bold and less acidic.", price: 155, image: img("coffee", 4) },
          { id: "bc-cappuccino", name: "Cappuccino", description: "Classic espresso with steamed milk and thick foam.", price: 135, image: img("coffee", 5) },
          { id: "bc-mocha", name: "White Mocha Frappe", description: "White chocolate, espresso and whipped cream.", price: 165, image: img("coffee", 6) },
        ],
      },
    ],
  },
  {
    id: "sugar-rush",
    name: "Sugar Rush Bakeshop",
    cuisines: ["Desserts", "Cakes", "Snacks"],
    category: "dessert",
    rating: 4.9,
    reviewCount: 1310,
    etaMin: 20,
    etaMax: 35,
    distanceKm: 2.2,
    deliveryFee: 35,
    freeDelivery: false,
    isNew: true,
    address: "San Juan City",
    cover: img("dessert", 1),
    sections: [
      {
        id: "cakes",
        title: "Signature Cakes",
        items: [
          { id: "sr-fudge", name: "Chocolate Fudge Cake Slice", description: "Rich chocolate layers with fudge frosting.", price: 135, image: img("dessert", 1), popular: true },
          { id: "sr-forest", name: "Black Forest Slice", description: "Cherry and cream on chocolate sponge.", price: 125, image: img("dessert", 2) },
          { id: "sr-cheesecake", name: "New York Cheesecake", description: "Creamy baked cheesecake on a graham base.", price: 155, image: img("dessert", 3) },
        ],
      },
      {
        id: "boxes",
        title: "Boxes & Slices",
        items: [
          { id: "sr-brownie", name: "Brownie Box of 6", description: "Fudgy brownies packed in a gift box.", price: 220, image: img("dessert", 4) },
          { id: "sr-loaf", name: "Moist Choco Loaf", description: "Soft chocolate loaf, great with coffee.", price: 180, image: img("dessert", 5) },
          { id: "sr-velvet", name: "Red Velvet Slice", description: "Classic red velvet with cream cheese frosting.", price: 140, image: img("dessert", 6) },
        ],
      },
    ],
  },
  {
    id: "noodle-republik",
    name: "Noodle Republik",
    cuisines: ["Noodles", "Asian", "Ramen"],
    category: "noodles",
    rating: 4.5,
    reviewCount: 760,
    etaMin: 25,
    etaMax: 40,
    distanceKm: 2.9,
    deliveryFee: 45,
    freeDelivery: false,
    address: "Ermita, Manila City",
    cover: img("noodles", 1),
    sections: [
      {
        id: "ramen",
        title: "Ramen",
        items: [
          { id: "nr-tonkotsu", name: "Tonkotsu Ramen", description: "Creamy pork broth, chashu, egg and noodles.", price: 280, image: img("noodles", 1), popular: true },
          { id: "nr-tantanmen", name: "Spicy Tantanmen", description: "Sesame-chili broth with minced pork.", price: 290, image: img("noodles", 3) },
        ],
      },
      {
        id: "bowls",
        title: "Bowls & Sides",
        items: [
          { id: "nr-wanton", name: "Beef Wanton Noodle Soup", description: "Beef broth, wanton dumplings and egg noodles.", price: 230, image: img("noodles", 2) },
          { id: "nr-stirfry", name: "Stir-Fry Noodles with Chicken", description: "Wok-tossed noodles, chicken and vegetables.", price: 220, image: img("noodles", 4) },
          { id: "nr-gyoza", name: "Pan-Fried Gyoza 5pc", description: "Crispy-bottom dumplings with dipping sauce.", price: 160, image: img("noodles", 5) },
          { id: "nr-mami", name: "Mami Classic", description: "Filipino-style chicken noodle soup.", price: 180, image: img("noodles", 6) },
        ],
      },
    ],
  },
  {
    id: "grill-rice",
    name: "Grill & Rice Co.",
    cuisines: ["Grilled", "Rice Meals", "Filipino"],
    category: "rice",
    rating: 4.6,
    reviewCount: 1105,
    etaMin: 20,
    etaMax: 30,
    distanceKm: 1.6,
    deliveryFee: 29,
    freeDelivery: false,
    address: "Kapitolyo, Pasig City",
    cover: img("rice", 1),
    sections: [
      {
        id: "inasal",
        title: "Inasal & BBQ",
        items: [
          { id: "gr-inasal", name: "Chicken Inasal Plate", description: "Charcoal-grilled chicken with atchara and rice.", price: 175, image: img("rice", 1), popular: true },
          { id: "gr-bbq", name: "Pork BBQ Skewers with Rice", description: "Two sweet-marinated skewers with garlic rice.", price: 185, image: img("rice", 2) },
        ],
      },
      {
        id: "plates",
        title: "Rice Plates",
        items: [
          { id: "gr-bangus", name: "Grilled Bangus Meal", description: "Milkfish marinated and grilled, with rice.", price: 199, image: img("rice", 3) },
          { id: "gr-tapa", name: "Beef Tapa Plate", description: "Cured beef strips with garlic rice and egg.", price: 210, image: img("rice", 4) },
          { id: "gr-combo", name: "Grilled Combo Platter", description: "Inasal, BBQ skewers, liempo. Good for 2-3.", price: 420, image: img("rice", 5) },
          { id: "gr-liempo", name: "Liempo Plate", description: "Grilled pork belly with soy-vinegar dip.", price: 195, image: img("rice", 6) },
        ],
      },
    ],
  },
  {
    id: "boba-heaven",
    name: "Boba Heaven",
    cuisines: ["Milk Tea", "Drinks", "Snacks"],
    category: "milktea",
    rating: 4.8,
    reviewCount: 2890,
    etaMin: 15,
    etaMax: 25,
    distanceKm: 0.7,
    deliveryFee: 0,
    freeDelivery: true,
    promo: "Free delivery on all orders",
    featured: true,
    address: "Maginhawa St, Quezon City",
    cover: img("milktea", 1),
    sections: [
      {
        id: "milktea",
        title: "Milk Tea",
        items: [
          { id: "bh-classic", name: "Classic Pearl Milk Tea", description: "Black tea, creamy milk and chewy pearls.", price: 130, image: img("milktea", 1), popular: true },
          { id: "bh-brown", name: "Brown Sugar Boba Milk Tea", description: "Caramelized brown sugar syrup and fresh milk.", price: 150, image: img("milktea", 2), popular: true },
          { id: "bh-taro", name: "Taro Milk Tea", description: "Nutty taro blended with creamy milk tea.", price: 140, image: img("milktea", 3) },
        ],
      },
      {
        id: "specials",
        title: "Specials",
        items: [
          { id: "bh-matcha", name: "Matcha Latte with Pearls", description: "Ceremonial matcha, milk and pearls.", price: 155, image: img("milktea", 4) },
          { id: "bh-winter", name: "Wintermelon Cheese Foam Tea", description: "Wintermelon tea with salted cheese foam.", price: 145, image: img("milktea", 5) },
        ],
      },
    ],
  },
];
