/**
 * Demo menu data for the "get" food delivery simulator.
 *
 * Real brand names appear for simulation purposes only — this project is not
 * affiliated with, endorsed by, or connected to any listed brand, and no real
 * orders or payments are processed. All prices are illustrative demo values.
 */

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
  /** Approximate coordinates used by the demo tracking map. */
  lat: number;
  lng: number;
  cover: string;
  sections: MenuSection[];
}

export interface Category {
  key: string;
  label: string;
  image: string;
}

export const VOUCHER_LABEL = "GET voucher: 20% off (up to ₱100)";

/**
 * Prefix for static asset URLs.
 *
 * The GitHub Pages deployment serves the app under /get/ (basePath), but
 * next/image with `unoptimized: true` does not prefix manually-built paths,
 * so every image path below runs through asset(). NEXT_PUBLIC_BASE_PATH is
 * inlined by next.config `env` only for the Pages build; local dev/server
 * builds get "" and unchanged root paths.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}

export const categories: Category[] = [
  { key: "all", label: "All", image: asset("/images/food/cover-filipino.png") },
  { key: "chicken", label: "Fried Chicken", image: asset("/images/food/chicken-bucket.png") },
  { key: "burger", label: "Burgers", image: asset("/images/food/burger-cheese.png") },
  { key: "pizza", label: "Pizza", image: asset("/images/food/pizza-pepperoni.png") },
  { key: "sushi", label: "Japanese", image: asset("/images/food/sushi-set.png") },
  { key: "filipino", label: "Filipino", image: asset("/images/food/kare-kare.png") },
  { key: "coffee", label: "Coffee", image: asset("/images/food/hot-latte.png") },
  { key: "dessert", label: "Desserts", image: asset("/images/food/cheesecake.png") },
  { key: "noodles", label: "Noodles", image: asset("/images/food/beef-noodle-soup.png") },
  { key: "rice", label: "Rice Meals", image: asset("/images/food/chao-fan.png") },
  { key: "milktea", label: "Milk Tea", image: asset("/images/food/boba-classic.png") },
];

const it = (
  id: string,
  name: string,
  description: string,
  price: number,
  food: string,
  popular = false
): MenuItem => ({
  id,
  name,
  description,
  price,
  image: asset(`/images/food/${food}.png`),
  popular: popular || undefined,
});

export const restaurants: Restaurant[] = [
  // ---------------------------------------------------------------------------
  // Real fast-food brands (simulated listings)
  // ---------------------------------------------------------------------------
  {
    id: "jollibee",
    name: "Jollibee",
    cuisines: ["Fried Chicken", "Fast Food", "Filipino"],
    category: "chicken",
    rating: 4.8,
    reviewCount: 8420,
    etaMin: 15,
    etaMax: 30,
    distanceKm: 1.1,
    deliveryFee: 39,
    freeDelivery: false,
    promo: "Chickenjoy cravings? Solo ₱90",
    featured: true,
    address: "123 Jupiter St, Bel-Air, Makati City",
    lat: 14.5655,
    lng: 121.0182,
    cover: asset("/images/food/fried-chicken-2.png"),
    sections: [
      {
        id: "chickenjoy",
        title: "Chickenjoy",
        items: [
          it("jb-c1", "1-pc Chickenjoy with Rice", "Crispy-licious juicy fried chicken with steamed rice and gravy.", 90, "fried-chicken-1", true),
          it("jb-c2", "2-pc Chickenjoy with Rice", "Two pieces of signature Chickenjoy, rice and a scoop of gravy.", 199, "fried-chicken-2"),
          it("jb-c3", "2-pc Chickenjoy Solo", "Two pieces of Chickenjoy served with gravy dip.", 179, "fried-chicken-solo"),
          it("jb-c4", "8-pc Chickenjoy Bucket", "Family-size bucket of eight crispy Chickenjoy pieces.", 749, "chicken-bucket", true),
          it("jb-c5", "6-pc Chickenjoy Bucket", "Six pieces of Chickenjoy with two cups of gravy.", 569, "chicken-bucket"),
        ],
      },
      {
        id: "jollibee-burgers",
        title: "Burgers & Sandwiches",
        items: [
          it("jb-b1", "Yumburger", "The classic beef burger with our signature creamy dressing.", 45, "burger-basic", true),
          it("jb-b2", "Cheesy Yumburger", "Beef patty with melted cheese and creamy dressing.", 60, "burger-cheese"),
          it("jb-b3", "Amazing Aloha Yumburger", "Beef patty, cheese and pineapple rings in a soft bun.", 115, "burger-cheese"),
          it("jb-b4", "Bacon Cheesy Yumburger", "Yumburger loaded with bacon strips and cheese.", 115, "burger-bacon"),
          it("jb-b5", "Crispy Chicken Sandwich", "Crunchy chicken fillet with mayo on a toasted bun.", 85, "chicken-sandwich"),
          it("jb-b6", "Spicy Chicken Sandwich", "Crispy chicken fillet with a spicy kick.", 90, "chicken-sandwich-spicy"),
        ],
      },
      {
        id: "jollibee-spaghetti",
        title: "Jolly Spaghetti & Palabok",
        items: [
          it("jb-s1", "Jolly Spaghetti", "Sweet-style spaghetti with hotdog slices and grated cheese.", 70, "spaghetti-filipino", true),
          it("jb-s2", "Jolly Spaghetti with Drink", "Jolly Spaghetti plus a regular softdrink.", 85, "spaghetti-filipino"),
          it("jb-s3", "Chickenjoy + Jolly Spaghetti Combo", "1-pc Chickenjoy with Jolly Spaghetti and a drink.", 169, "spaghetti-filipino"),
          it("jb-s4", "Palabok Fiesta", "Rice noodles with shrimp sauce, chicharon, egg and pork.", 110, "palabok"),
        ],
      },
      {
        id: "jollibee-breakfast",
        title: "Breakfast (6-11 AM)",
        items: [
          it("jb-f1", "Tapsilog", "Beef tapa, garlic rice, sunny-side egg and tomato.", 115, "silog-pork", true),
          it("jb-f2", "Longsilog", "Sweet longganisa, garlic rice and sunny-side egg.", 99, "silog-pork"),
          it("jb-f3", "Corned Beef Silog", "Corned beef with garlic rice and egg.", 105, "silog-pork"),
          it("jb-f4", "Breakfast Chickenjoy", "1-pc Chickenjoy with garlic rice and gravy.", 99, "fried-chicken-1"),
        ],
      },
      {
        id: "jollibee-pies",
        title: "Pies, Sides & Drinks",
        items: [
          it("jb-p1", "Peach Mango Pie", "Crispy golden pie filled with peach and mango.", 42, "hand-pie", true),
          it("jb-p2", "Chocolate Sundae", "Soft-serve sundae with chocolate topping.", 45, "sundae"),
          it("jb-p3", "Jolly Crisscut Fries", "Crisscut fries, extra crispy.", 55, "fries"),
          it("jb-p4", "Buttered Corn", "Sweet corn kernels with butter.", 40, "corn"),
          it("jb-p5", "Softdrink (Regular)", "Ice-cold cola in a regular cup.", 35, "cola"),
        ],
      },
    ],
  },
  {
    id: "mcdonalds",
    name: "McDonald's",
    cuisines: ["Burgers", "Fast Food", "American"],
    category: "burger",
    rating: 4.7,
    reviewCount: 9310,
    etaMin: 15,
    etaMax: 30,
    distanceKm: 0.8,
    deliveryFee: 49,
    freeDelivery: false,
    promo: "Big Mac ₱199 all day",
    featured: true,
    address: "Corner Kalayaan Ave, Poblacion, Makati City",
    lat: 14.568,
    lng: 121.022,
    cover: asset("/images/food/burger-cheese.png"),
    sections: [
      {
        id: "mcd-burgers",
        title: "Burgers",
        items: [
          it("mc-b1", "Cheeseburger", "Beef patty with melty cheese, pickles, onions, ketchup and mustard.", 89, "burger-cheese", true),
          it("mc-b2", "Burger McDo", "Filipino-style burger with sweet-style sauce.", 75, "burger-basic"),
          it("mc-b3", "Double Cheeseburger", "Twice the beef, twice the cheese.", 140, "burger-double"),
          it("mc-b4", "Big Mac", "Two beef patties, special sauce, lettuce and cheese on a sesame bun.", 199, "burger-cheese", true),
          it("mc-b5", "Quarter Pounder with Cheese", "A quarter pound of beef with two slices of cheese.", 219, "burger-double"),
        ],
      },
      {
        id: "mcd-chicken",
        title: "Chicken & Nuggets",
        items: [
          it("mc-c1", "McChicken Sandwich", "Crispy chicken fillet with shredded lettuce and mayo.", 115, "chicken-sandwich", true),
          it("mc-c2", "Crispy Chicken Sandwich", "Golden crispy fillet sandwich.", 110, "chicken-sandwich"),
          it("mc-c3", "McSpicy", "Extra-crispy fillet with spicy mayo.", 135, "chicken-sandwich-spicy"),
          it("mc-c4", "6-pc Chicken McNuggets", "Six bite-sized nuggets with your choice of dip.", 135, "chicken-nuggets", true),
          it("mc-c5", "10-pc Chicken McNuggets", "Ten McNuggets with two dips.", 195, "chicken-nuggets"),
        ],
      },
      {
        id: "mcd-fries",
        title: "Fries & Sides",
        items: [
          it("mc-f1", "Fries (Small)", "World-famous fries, lightly salted.", 50, "fries"),
          it("mc-f2", "Fries (Medium)", "The medium box of world-famous fries.", 65, "fries"),
          it("mc-f3", "Fries (Large)", "The large box of world-famous fries.", 85, "fries", true),
          it("mc-f4", "Hash Brown", "Golden, crispy breakfast hash brown.", 35, "hash-brown"),
          it("mc-f5", "McShare Fries", "Big box of fries to share.", 105, "fries"),
        ],
      },
      {
        id: "mcd-breakfast",
        title: "Breakfast (6-11 AM)",
        items: [
          it("mc-e1", "Egg McMuffin", "Toasted English muffin, egg and cheese.", 95, "breakfast-sandwich"),
          it("mc-e2", "Sausage McMuffin with Egg", "Sausage patty, egg and cheese on a muffin.", 105, "breakfast-sandwich"),
          it("mc-e3", "Hotcakes (2 pc)", "Two fluffy hotcakes with butter and syrup.", 70, "hotcakes"),
          it("mc-e4", "Sausage Platter with Rice", "Sausage patties served with steamed rice.", 99, "silog-pork"),
        ],
      },
      {
        id: "mcd-desserts",
        title: "Desserts & Drinks",
        items: [
          it("mc-d1", "McFlurry with Oreo", "Vanilla soft-serve blended with Oreo pieces.", 65, "ice-cream-cup", true),
          it("mc-d2", "Hot Fudge Sundae", "Soft-serve with hot fudge topping.", 45, "sundae"),
          it("mc-d3", "Coke (Medium)", "Ice-cold Coca-Cola.", 55, "cola"),
          it("mc-d4", "Iced Latte", "Espresso, milk and ice.", 90, "iced-latte"),
        ],
      },
    ],
  },
  {
    id: "kfc",
    name: "KFC",
    cuisines: ["Fried Chicken", "Fast Food", "American"],
    category: "chicken",
    rating: 4.6,
    reviewCount: 6140,
    etaMin: 20,
    etaMax: 35,
    distanceKm: 1.5,
    deliveryFee: 45,
    freeDelivery: false,
    promo: "8-pc Bucket ₱649",
    featured: true,
    address: "Rockwell Drive, Poblacion, Makati City",
    lat: 14.5674,
    lng: 121.0212,
    cover: asset("/images/food/chicken-bucket.png"),
    sections: [
      {
        id: "kfc-original",
        title: "Original Recipe Chicken",
        items: [
          it("kfc-1", "1-pc Chicken Meal", "One piece of the Colonel's Original Recipe with rice and drink.", 105, "fried-chicken-1", true),
          it("kfc-2", "2-pc Chicken Meal", "Two pieces of Original Recipe chicken with rice.", 179, "fried-chicken-2", true),
          it("kfc-3", "3-pc Chicken Meal", "Three pieces of finger-lickin' chicken with rice.", 245, "chicken-meal-3"),
          it("kfc-4", "8-pc Chicken Bucket", "Bucket of eight, Original Recipe.", 649, "chicken-bucket"),
          it("kfc-5", "Hot & Crispy 2-pc", "Two pieces of Hot & Crispy spicy chicken.", 185, "fried-chicken-solo"),
        ],
      },
      {
        id: "kfc-burgers",
        title: "Burgers & Wraps",
        items: [
          it("kfc-6", "Zinger", "Spicy crispy chicken fillet with lettuce and mayo.", 125, "chicken-sandwich-spicy", true),
          it("kfc-7", "KFC Twister", "Crispy strips, lettuce and mayo rolled in a warm tortilla.", 135, "chicken-wrap"),
          it("kfc-8", "Chicken Sandwich", "Classic crispy chicken sandwich.", 115, "chicken-sandwich"),
          it("kfc-9", "Zinger Double Down", "Two chicken fillets instead of buns, with cheese and bacon.", 165, "burger-double"),
        ],
      },
      {
        id: "kfc-sides",
        title: "Sides & Drinks",
        items: [
          it("kfc-10", "Mashed Potato", "Creamy mashed potato with gravy.", 45, "mashed-potato"),
          it("kfc-11", "Coleslaw", "Fresh cabbage coleslaw.", 45, "coleslaw"),
          it("kfc-12", "Fries (Regular)", "Golden seasoned fries.", 55, "fries"),
          it("kfc-13", "Coke (Regular)", "Ice-cold Coca-Cola.", 35, "cola"),
        ],
      },
    ],
  },
  {
    id: "burger-king",
    name: "Burger King",
    cuisines: ["Burgers", "Fast Food", "American"],
    category: "burger",
    rating: 4.5,
    reviewCount: 3830,
    etaMin: 20,
    etaMax: 35,
    distanceKm: 1.9,
    deliveryFee: 45,
    freeDelivery: false,
    address: "Paseo de Roxas, Makati City",
    lat: 14.5639,
    lng: 121.0238,
    cover: asset("/images/food/burger-whopper.png"),
    sections: [
      {
        id: "bk-whopper",
        title: "Whopper Collection",
        items: [
          it("bk-1", "Whopper", "Flame-grilled beef patty with tomatoes, lettuce, mayo, pickles and onions.", 179, "burger-whopper", true),
          it("bk-2", "Whopper Jr.", "The junior version of the flame-grilled classic.", 99, "burger-whopper"),
          it("bk-3", "Double Whopper", "Double flame-grilled beef patties with all the fixings.", 269, "burger-double"),
          it("bk-4", "Bacon King", "Beef patty piled with crispy bacon and cheese.", 235, "burger-bacon", true),
          it("bk-5", "Whopper Jr. Meal", "Whopper Jr. with fries and a drink.", 149, "burger-whopper"),
        ],
      },
      {
        id: "bk-chicken",
        title: "Chicken & Sides",
        items: [
          it("bk-6", "Chicken Royale", "Crispy chicken fillet with lettuce and mayo.", 139, "chicken-sandwich"),
          it("bk-7", "Crispy Chicken Jr.", "Junior crispy chicken sandwich.", 89, "chicken-sandwich"),
          it("bk-8", "Onion Rings", "Crispy golden onion rings.", 69, "onion-rings"),
          it("bk-9", "King Fries (Large)", "Thick-cut golden fries.", 75, "fries"),
        ],
      },
      {
        id: "bk-desserts",
        title: "Desserts",
        items: [
          it("bk-10", "Hershey's Sundae Pie", "Chocolate cream pie on a chocolate cookie crust.", 85, "cream-pie", true),
          it("bk-11", "Sundae", "Soft-serve sundae with chocolate syrup.", 45, "sundae"),
        ],
      },
    ],
  },
  {
    id: "wendys",
    name: "Wendy's",
    cuisines: ["Burgers", "Fast Food", "American"],
    category: "burger",
    rating: 4.5,
    reviewCount: 2560,
    etaMin: 20,
    etaMax: 35,
    distanceKm: 2.1,
    deliveryFee: 49,
    freeDelivery: false,
    isNew: true,
    address: "Ayala Ave, Makati City",
    lat: 14.5624,
    lng: 121.0246,
    cover: asset("/images/food/burger-double.png"),
    sections: [
      {
        id: "wd-burgers",
        title: "Signature Burgers",
        items: [
          it("wd-1", "Dave's Single", "Cheese, crispy lettuce, tomato, pickles and onion on a fresh beef patty.", 165, "burger-cheese", true),
          it("wd-2", "Dave's Double", "Two fresh beef patties with all the toppings.", 225, "burger-double"),
          it("wd-3", "Baconator", "Two beef patties, six strips of bacon and cheese.", 255, "burger-bacon", true),
          it("wd-4", "Son of Baconator", "Two smaller patties with bacon and cheese.", 199, "burger-bacon"),
        ],
      },
      {
        id: "wd-chicken",
        title: "Chicken & Sides",
        items: [
          it("wd-5", "Spicy Chicken Sandwich", "Breaded spicy chicken fillet with lettuce, tomato and mayo.", 165, "chicken-sandwich-spicy"),
          it("wd-6", "Crispy Fries (Medium)", "Natural-cut fries with sea salt.", 75, "fries"),
          it("wd-7", "4-pc Chicken Nuggets", "Crispy nuggets with your choice of dip.", 99, "chicken-nuggets"),
          it("wd-8", "Baked Potato with Sour Cream & Chives", "Fluffy baked potato loaded with sour cream and chives.", 95, "baked-potato"),
        ],
      },
      {
        id: "wd-frosty",
        title: "Frosty & Drinks",
        items: [
          it("wd-9", "Chocolate Frosty", "The iconic Frosty — not a shake, not ice cream.", 65, "ice-cream-cup", true),
          it("wd-10", "Vanilla Frosty", "The classic vanilla Frosty.", 65, "ice-cream-cup"),
          it("wd-11", "Coke (Medium)", "Ice-cold Coca-Cola.", 50, "cola"),
        ],
      },
    ],
  },
  {
    id: "chowking",
    name: "Chowking",
    cuisines: ["Chinese", "Filipino", "Fast Food"],
    category: "filipino",
    rating: 4.6,
    reviewCount: 5120,
    etaMin: 15,
    etaMax: 30,
    distanceKm: 1.3,
    deliveryFee: 35,
    freeDelivery: false,
    promo: "Chao Fan from ₱85",
    address: "Valero St, Salcedo Village, Makati City",
    lat: 14.5706,
    lng: 121.0262,
    cover: asset("/images/food/lauriat.png"),
    sections: [
      {
        id: "ck-chaofan",
        title: "Chao Fan",
        items: [
          it("ck-1", "Beef Chao Fan", "Fried rice with beef, egg and vegetables.", 89, "chao-fan", true),
          it("ck-2", "Bacon Chao Fan", "Fried rice with bacon bits and egg.", 95, "chao-fan"),
          it("ck-3", "Salted Fish Chao Fan", "Fried rice with salted fish and chicken.", 85, "chao-fan"),
          it("ck-4", "Yangchow Fried Rice", "Classic yangchow fried rice with shrimp and pork.", 99, "fried-rice"),
        ],
      },
      {
        id: "ck-lauriat",
        title: "Lauriat & Mains",
        items: [
          it("ck-5", "Beef Wonton Lauriat", "Full meal with beef wonton mami, rice, siomai and dessert.", 179, "lauriat", true),
          it("ck-6", "Sweet & Sour Pork Lauriat", "Sweet and sour pork with rice, lumpia and dessert.", 165, "sweet-sour-pork"),
          it("ck-7", "Braised Beef Noodle Soup", "Slow-braised beef with egg noodles in rich broth.", 155, "beef-noodle-soup"),
          it("ck-8", "Beef Wonton Mami", "Noodle soup with beef and wontons.", 129, "beef-noodle-soup"),
        ],
      },
      {
        id: "ck-dimsum",
        title: "Dimsum",
        items: [
          it("ck-9", "Siopao Asado", "Steamed bun with sweet asado pork filling.", 55, "siopao", true),
          it("ck-10", "Siopao Bola-Bola", "Steamed bun with meatball and egg filling.", 60, "siopao"),
          it("ck-11", "Buchi (2 pc)", "Sesame-coated glutinous rice balls with red bean filling.", 50, "buchi"),
        ],
      },
      {
        id: "ck-desserts",
        title: "Desserts & Drinks",
        items: [
          it("ck-12", "Halo-Halo", "Shaved ice, sweet beans, leche flan and ice cream.", 89, "halo-halo", true),
          it("ck-13", "Nido Real Ice Cream Sundae", "Vanilla ice cream sundae with toppings.", 55, "sundae"),
          it("ck-14", "Softdrink (Regular)", "Ice-cold cola in a regular cup.", 35, "cola"),
        ],
      },
    ],
  },
  {
    id: "mang-inasal",
    name: "Mang Inasal",
    cuisines: ["Inasal", "Filipino", "Grilled"],
    category: "rice",
    rating: 4.7,
    reviewCount: 4410,
    etaMin: 20,
    etaMax: 35,
    distanceKm: 1.7,
    deliveryFee: 39,
    freeDelivery: false,
    address: "Chino Roces Ave, Makati City",
    lat: 14.5618,
    lng: 121.0187,
    cover: asset("/images/food/inasal.png"),
    sections: [
      {
        id: "mi-inasal",
        title: "Chicken Inasal",
        items: [
          it("mi-1", "Paa (Chicken Leg) Solo", "Charcoal-grilled chicken leg with sinamak and chicken oil.", 129, "inasal", true),
          it("mi-2", "Paa Meal with Rice", "Paa inasal served with rice and chicken oil.", 149, "inasal", true),
          it("mi-3", "Pecho (Chicken Breast) Solo", "Grilled chicken breast quarter.", 179, "inasal"),
          it("mi-4", "Pecho Meal with Rice", "Pecho inasal with rice, sinamak and chicken oil.", 209, "inasal"),
          it("mi-5", "Extra Rice", "One cup of steamed rice.", 30, "rice-bowl"),
        ],
      },
      {
        id: "mi-grills",
        title: "Grills & Sizzling",
        items: [
          it("mi-6", "Sizzling Sisig", "Sizzling pork sisig with calamansi and chili.", 149, "sisig", true),
          it("mi-7", "Pork BBQ Skewers (2 pc) with Rice", "Sweet-marinated grilled pork skewers.", 185, "bbq-skewers"),
        ],
      },
      {
        id: "mi-desserts",
        title: "Desserts & More",
        items: [
          it("mi-8", "Halo-Halo", "Classic halo-halo with ube, beans and ice cream.", 79, "halo-halo"),
          it("mi-9", "Palabok", "Palabok with chicharon and egg.", 99, "palabok"),
        ],
      },
    ],
  },
  {
    id: "greenwich",
    name: "Greenwich",
    cuisines: ["Pizza", "Pasta", "Fast Food"],
    category: "pizza",
    rating: 4.5,
    reviewCount: 3320,
    etaMin: 20,
    etaMax: 35,
    distanceKm: 1.6,
    deliveryFee: 39,
    freeDelivery: false,
    address: "Gil Puyat Ave, Makati City",
    lat: 14.5697,
    lng: 121.0274,
    cover: asset("/images/food/lasagna.png"),
    sections: [
      {
        id: "gw-pizza",
        title: "Pizza",
        items: [
          it("gw-1", "Hawaiian Overload", "Ham and pineapple on a cheesy pizza.", 189, "pizza-hawaiian", true),
          it("gw-2", "Pepperoni Crispy Thins", "Thin-crust pizza with pepperoni and cheese.", 199, "pepperoni-thins"),
          it("gw-3", "Double Cheese Meltdown", "Loaded with double mozzarella and cheddar.", 199, "pizza-cheese"),
          it("gw-4", "Barkada Size Hawaiian Overload", "Big 12-inch Hawaiian pizza for sharing.", 399, "pizza-hawaiian", true),
        ],
      },
      {
        id: "gw-pasta",
        title: "Pasta & Chicken",
        items: [
          it("gw-6", "Lasagna Supreme", "Layered pasta with meat sauce and cheese.", 155, "lasagna", true),
          it("gw-7", "Creamy Carbonara", "Creamy white-sauce carbonara with bacon.", 135, "carbonara"),
          it("gw-8", "1-pc Crispy Chicken with Rice", "Greenwich crispy fried chicken with rice.", 99, "fried-chicken-1"),
        ],
      },
    ],
  },
  {
    id: "pizza-hut",
    name: "Pizza Hut",
    cuisines: ["Pizza", "Pasta", "Western"],
    category: "pizza",
    rating: 4.6,
    reviewCount: 2980,
    etaMin: 25,
    etaMax: 40,
    distanceKm: 2.4,
    deliveryFee: 49,
    freeDelivery: false,
    promo: "Personal Pan from ₱199",
    featured: true,
    address: "Glorietta, Ayala Center, Makati City",
    lat: 14.5591,
    lng: 121.0211,
    cover: asset("/images/food/pizza-pan.png"),
    sections: [
      {
        id: "ph-pan",
        title: "Pan Pizza",
        items: [
          it("ph-1", "Personal Pan Pizza", "Personal-size pan pizza with your choice of flavor.", 199, "pizza-pan", true),
          it("ph-2", "Medium Pan Pizza — Hawaiian", "Classic Hawaiian on the Original Pan.", 449, "pizza-hawaiian"),
          it("ph-3", "Large Pan Pizza — Meat Lovers", "Loaded with ham, beef, pepperoni and sausage.", 599, "pizza-pepperoni", true),
          it("ph-4", "Large Stuffed Crust — Super Supreme", "Cheese-stuffed crust with the works.", 649, "pizza-supreme"),
        ],
      },
      {
        id: "ph-sides",
        title: "Sides & Pasta",
        items: [
          it("ph-6", "Breadsticks (5 pc)", "Garlic breadsticks with dip.", 149, "breadsticks"),
          it("ph-7", "Chicken Wings (6 pc)", "Tossed in your choice of sauce.", 249, "chicken-wings"),
          it("ph-8", "Creamy Bacon Carbonara", "Creamy carbonara with bacon bits.", 199, "carbonara"),
        ],
      },
    ],
  },
  {
    id: "popeyes",
    name: "Popeyes",
    cuisines: ["Fried Chicken", "Fast Food", "Cajun"],
    category: "chicken",
    rating: 4.6,
    reviewCount: 1980,
    etaMin: 20,
    etaMax: 35,
    distanceKm: 1.8,
    deliveryFee: 45,
    freeDelivery: false,
    promo: "Famous Chicken Sandwich ₱165",
    isNew: true,
    address: "Buendia Ave, Makati City",
    lat: 14.5657,
    lng: 121.0257,
    cover: asset("/images/food/chicken-sandwich.png"),
    sections: [
      {
        id: "pp-chicken",
        title: "Louisiana Chicken",
        items: [
          it("pp-1", "1-pc Fried Chicken with Rice", "Marinated 12 hours, hand-breaded fried chicken.", 135, "fried-chicken-2", true),
          it("pp-2", "2-pc Fried Chicken Meal", "Two pieces with rice and a drink.", 225, "fried-chicken-2"),
          it("pp-3", "8-pc Family Box", "Eight pieces of Louisiana-style chicken.", 799, "chicken-bucket", true),
        ],
      },
      {
        id: "pp-sandwiches",
        title: "Sandwiches & Tenders",
        items: [
          it("pp-4", "Chicken Sandwich (Classic)", "The famous crispy chicken sandwich with pickles.", 165, "chicken-sandwich", true),
          it("pp-5", "Chicken Sandwich (Spicy)", "Spicy mayo version of the famous sandwich.", 165, "chicken-sandwich-spicy"),
          it("pp-6", "Cajun Tenders (5 pc)", "Hand-breaded tenders with cajun seasonings.", 215, "chicken-tenders"),
        ],
      },
      {
        id: "pp-sides",
        title: "Sides",
        items: [
          it("pp-7", "Buttermilk Biscuit", "Flaky buttermilk biscuit.", 55, "biscuit"),
          it("pp-8", "Cajun Fries (Regular)", "Crispy fries with cajun seasoning.", 85, "fries"),
          it("pp-9", "Mashed Potato with Cajun Gravy", "Creamy mashed potato with cajun gravy.", 75, "mashed-potato"),
        ],
      },
    ],
  },
  {
    id: "shakeys",
    name: "Shakey's",
    cuisines: ["Pizza", "Chicken", "American"],
    category: "pizza",
    rating: 4.5,
    reviewCount: 2740,
    etaMin: 25,
    etaMax: 40,
    distanceKm: 2.2,
    deliveryFee: 49,
    freeDelivery: false,
    address: "Del Pilar St, Salcedo Village, Makati City",
    lat: 14.5597,
    lng: 121.0193,
    cover: asset("/images/food/pizza-supreme.png"),
    sections: [
      {
        id: "sh-pizza",
        title: "Pizza",
        items: [
          it("sh-1", "Manager's Choice (Medium)", "Ham, pepperoni, salami, mushrooms, peppers and onions.", 349, "burger-cheese", true),
          it("sh-2", "Shakey's Special (Medium)", "Loaded meat and veggie special.", 399, "pizza-supreme"),
          it("sh-3", "Pepperoni Fiesta (Medium)", "Double pepperoni and mozzarella.", 349, "pizza-pepperoni"),
          it("sh-4", "Cheese & Mushroom (Medium)", "Mushrooms and double cheese.", 329, "pizza-cheese"),
        ],
      },
      {
        id: "sh-chicken",
        title: "Chicken & Mojos",
        items: [
          it("sh-5", "Bucket of Chicken (6 pc)", "Six pieces of golden fried chicken.", 549, "chicken-bucket", true),
          it("sh-6", "Mojo Potatoes (5 pc)", "The famous breaded potato slices.", 149, "mojo-potatoes"),
          it("sh-7", "Crispy Chicken (2 pc) with Rice", "Golden fried chicken with rice.", 199, "fried-chicken-2"),
        ],
      },
      {
        id: "sh-pasta",
        title: "Pasta",
        items: [
          it("sh-8", "Baked Creamy Carbonara", "Oven-baked creamy carbonara.", 155, "carbonara"),
          it("sh-9", "Spaghetti with Meatballs", "Spaghetti topped with meatballs and tomato sauce.", 175, "spaghetti-meatballs"),
        ],
      },
    ],
  },
  {
    id: "starbucks",
    name: "Starbucks",
    cuisines: ["Coffee", "Drinks", "Cafe"],
    category: "coffee",
    rating: 4.7,
    reviewCount: 6650,
    etaMin: 15,
    etaMax: 30,
    distanceKm: 1.0,
    deliveryFee: 45,
    freeDelivery: false,
    address: "L.V. Locsin Bldg, Makati City",
    lat: 14.5663,
    lng: 121.0175,
    cover: asset("/images/food/white-mocha-frappe.png"),
    sections: [
      {
        id: "sb-frap",
        title: "Frappuccino Blended",
        items: [
          it("sb-1", "Caramel Frappuccino (Tall)", "Caramel, milk and ice blended with coffee.", 180, "iced-latte", true),
          it("sb-2", "Mocha Frappuccino (Tall)", "Chocolate and coffee blended with ice.", 180, "white-mocha-frappe"),
          it("sb-3", "Java Chip Frappuccino (Tall)", "Coffee blended with chocolate chips.", 190, "white-mocha-frappe"),
        ],
      },
      {
        id: "sb-espresso",
        title: "Espresso & Brewed",
        items: [
          it("sb-4", "Caffè Latte (Tall)", "Espresso with steamed milk.", 170, "hot-latte", true),
          it("sb-5", "Caramel Macchiato (Tall)", "Vanilla, milk, espresso and caramel drizzle.", 185, "caramel-macchiato", true),
          it("sb-6", "Americano (Tall)", "Espresso shots with hot water.", 150, "americano"),
        ],
      },
      {
        id: "sb-food",
        title: "Bakes & Snacks",
        items: [
          it("sb-7", "Blueberry Cheesecake", "Creamy cheesecake with blueberry topping.", 195, "cheesecake", true),
          it("sb-8", "Chocolate Chip Cookie", "Soft-baked cookie with chocolate chips.", 110, "cookie"),
          it("sb-9", "Ham & Cheese Croissant", "Buttery croissant with ham and cheese.", 145, "croissant"),
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Neighborhood (fictional) restaurants
  // ---------------------------------------------------------------------------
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
    lat: 14.5672,
    lng: 121.017,
    cover: asset("/images/food/chicken-bucket.png"),
    sections: [
      {
        id: "bestsellers",
        title: "Bestsellers",
        items: [
          it("kc-bucket", "8-pc Chicken Bucket", "Eight pieces of our signature crispy fried chicken. Good for 3-4.", 549, "chicken-bucket", true),
          it("kc-2pc", "2-pc Chicken with Rice", "Two pieces of crispy chicken with steamed rice and gravy.", 149, "fried-chicken-2", true),
          it("kc-wings", "6-pc Spicy Chicken Wings", "Tossed in our house-made spicy glaze. Extra napkins included.", 289, "chicken-wings"),
        ],
      },
      {
        id: "combos",
        title: "Combos & Sandwiches",
        items: [
          it("kc-feast", "Family Feast Combo", "8-pc chicken, 4 rice, mashed potato and coleslaw.", 899, "chicken-bucket"),
          it("kc-tenders", "5-pc Chicken Tenders", "Hand-breaded tenders with honey mustard dip.", 249, "chicken-tenders"),
          it("kc-sandwich", "Crispy Chicken Sandwich", "Crispy fillet, pickles and mayo on a toasted bun.", 169, "chicken-sandwich"),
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
    lat: 14.5532,
    lng: 121.0249,
    cover: asset("/images/food/smash-burger.png"),
    sections: [
      {
        id: "bestsellers",
        title: "Bestsellers",
        items: [
          it("bj-classic", "Classic Cheeseburger", "Juicy beef patty, cheddar, lettuce, tomato and our secret sauce.", 159, "burger-cheese", true),
          it("bj-smash", "Double Smash Burger", "Two smashed patties with double cheese and caramelized onions.", 259, "smash-burger", true),
          it("bj-bacon", "Bacon Mushroom Melt", "Beef patty topped with bacon, sauteed mushrooms and melted cheese.", 219, "burger-bacon"),
        ],
      },
      {
        id: "sides",
        title: "Sides & Combos",
        items: [
          it("bj-fries", "Crispy Fries (Large)", "Golden fries lightly salted. Best eaten straight from the bag.", 99, "fries"),
          it("bj-combo", "Junction Meal Combo", "Cheeseburger, large fries and a drink.", 299, "smash-burger"),
          it("bj-deluxe", "Junction Deluxe Burger", "Double patties, egg, cheese and house BBQ sauce.", 199, "burger-double"),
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
    lat: 14.569,
    lng: 121.0268,
    cover: asset("/images/food/pizza-pepperoni.png"),
    sections: [
      {
        id: "bestsellers",
        title: "Bestsellers",
        items: [
          it("np-pepperoni", "Pepperoni Classica 10\"", "Wood-fired pizza loaded with pepperoni and mozzarella.", 449, "pizza-pepperoni", true),
          it("np-meat", "Meat Lovers 12\"", "Ham, bacon, pepperoni, sausage and extra cheese.", 599, "pizza-supreme"),
          it("np-hawaiian", "Hawaiian Overload 10\"", "Ham and double pineapple on our classic dough.", 469, "pizza-hawaiian"),
        ],
      },
      {
        id: "classic",
        title: "Classic & Sides",
        items: [
          it("np-margherita", "Margherita 10\"", "San Marzano tomato, fresh mozzarella and basil.", 399, "pizza-cheese"),
          it("np-garlic", "Garlic Cheesy Bread", "Freshly baked bread with garlic butter and melted cheese.", 169, "garlic-bread"),
          it("np-formaggi", "Quattro Formaggi 10\"", "Mozzarella, gorgonzola, fontina and parmesan.", 479, "pizza-cheese"),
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
    lat: 14.5677,
    lng: 121.0245,
    cover: asset("/images/food/sushi-set.png"),
    sections: [
      {
        id: "rolls",
        title: "Signature Rolls",
        items: [
          it("ss-salmon", "Salmon Aburi Roll 8pc", "Torched salmon, mayo drizzle and spring onion.", 380, "tempura-roll", true),
          it("ss-california", "California Maki 8pc", "Crab stick, cucumber, avocado and tobiko.", 260, "sushi-set", true),
          it("ss-ebi", "Ebi Tempura Roll", "Crispy shrimp tempura rolled with sushi rice.", 340, "tempura-roll"),
        ],
      },
      {
        id: "bowls",
        title: "Bowls & Platters",
        items: [
          it("ss-sashimi", "Sashimi Platter", "Chef's daily selection of fresh sashimi.", 580, "sashimi"),
          it("ss-chirashi", "Chirashi Don", "Assorted sashimi over seasoned sushi rice.", 420, "chirashi"),
          it("ss-set", "Mixed Sushi Set", "Nigiri and maki assortment with wasabi and soy.", 450, "sushi-set"),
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
    lat: 14.573,
    lng: 120.986,
    cover: asset("/images/food/sinigang.png"),
    sections: [
      {
        id: "bahay",
        title: "Lutong Bahay",
        items: [
          it("al-adobo", "Chicken Adobo with Rice", "Slow-braised chicken in soy, vinegar and garlic.", 139, "inasal", true),
          it("al-sinigang", "Sinigang na Baboy", "Pork in sour tamarind broth with vegetables.", 189, "sinigang"),
          it("al-kare", "Kare-Kare Good for 2", "Oxtail in peanut sauce with bagoong.", 389, "kare-kare"),
        ],
      },
      {
        id: "silog",
        title: "Silog & Crunchy",
        items: [
          it("al-tapsi", "Tapsilog", "Beef tapa, garlic rice and sunny-side egg.", 159, "silog-pork", true),
          it("al-lechon", "Lechon Kawali Plate", "Crispy pork belly with rice and lechon sauce.", 199, "lechon-kawali"),
          it("al-lumpia", "Lumpiang Shanghai 10pc", "Crunchy pork spring rolls with sweet chili dip.", 129, "lumpia"),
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
    lat: 14.562,
    lng: 121.0195,
    cover: asset("/images/food/hot-latte.png"),
    sections: [
      {
        id: "coffee",
        title: "Coffee",
        items: [
          it("bc-iced-latte", "Iced Caramel Latte", "Double espresso, milk and house caramel over ice.", 145, "iced-latte", true),
          it("bc-spanish", "Spanish Latte", "Espresso, milk and condensed milk. Sweet and strong.", 140, "hot-latte"),
          it("bc-americano", "Hot Americano", "Two shots of espresso topped with hot water.", 110, "americano"),
        ],
      },
      {
        id: "special",
        title: "Cold & Special",
        items: [
          it("bc-coldbrew", "Cold Brew Bottle", "Steeped 18 hours. Smooth, bold and less acidic.", 155, "cold-brew"),
          it("bc-cappuccino", "Cappuccino", "Classic espresso with steamed milk and thick foam.", 135, "hot-latte"),
          it("bc-mocha", "White Mocha Frappe", "White chocolate, espresso and whipped cream.", 165, "white-mocha-frappe"),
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
    lat: 14.601,
    lng: 121.03,
    cover: asset("/images/food/cheesecake.png"),
    sections: [
      {
        id: "cakes",
        title: "Signature Cakes",
        items: [
          it("sr-fudge", "Chocolate Fudge Cake Slice", "Rich chocolate layers with fudge frosting.", 135, "chocolate-cake", true),
          it("sr-forest", "Black Forest Slice", "Cherry and cream on chocolate sponge.", 125, "chocolate-cake"),
          it("sr-cheesecake", "New York Cheesecake", "Creamy baked cheesecake on a graham base.", 155, "cheesecake"),
        ],
      },
      {
        id: "boxes",
        title: "Boxes & Slices",
        items: [
          it("sr-brownie", "Brownie Box of 6", "Fudgy brownies packed in a gift box.", 220, "brownie"),
          it("sr-loaf", "Moist Choco Loaf", "Soft chocolate loaf, great with coffee.", 180, "choco-loaf"),
          it("sr-velvet", "Red Velvet Slice", "Classic red velvet with cream cheese frosting.", 140, "red-velvet"),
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
    lat: 14.577,
    lng: 120.987,
    cover: asset("/images/food/tantanmen.png"),
    sections: [
      {
        id: "ramen",
        title: "Ramen",
        items: [
          it("nr-tonkotsu", "Tonkotsu Ramen", "Creamy pork broth, chashu, egg and noodles.", 280, "tonkotsu-ramen", true),
          it("nr-tantanmen", "Spicy Tantanmen", "Sesame-chili broth with minced pork.", 290, "tantanmen"),
        ],
      },
      {
        id: "bowls",
        title: "Bowls & Sides",
        items: [
          it("nr-wanton", "Beef Wanton Noodle Soup", "Beef broth, wanton dumplings and egg noodles.", 230, "beef-noodle-soup"),
          it("nr-stirfry", "Stir-Fry Noodles with Chicken", "Wok-tossed noodles, chicken and vegetables.", 220, "tantanmen"),
          it("nr-gyoza", "Pan-Fried Gyoza 5pc", "Crispy-bottom dumplings with dipping sauce.", 160, "gyoza"),
          it("nr-mami", "Mami Classic", "Filipino-style chicken noodle soup.", 180, "beef-noodle-soup"),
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
    lat: 14.581,
    lng: 121.026,
    cover: asset("/images/food/bbq-skewers.png"),
    sections: [
      {
        id: "inasal",
        title: "Inasal & BBQ",
        items: [
          it("gr-inasal", "Chicken Inasal Plate", "Charcoal-grilled chicken with atchara and rice.", 175, "inasal", true),
          it("gr-bbq", "Pork BBQ Skewers with Rice", "Two sweet-marinated skewers with garlic rice.", 185, "bbq-skewers"),
        ],
      },
      {
        id: "plates",
        title: "Rice Plates",
        items: [
          it("gr-bangus", "Grilled Bangus Meal", "Milkfish marinated and grilled, with rice.", 199, "inasal"),
          it("gr-tapa", "Beef Tapa Plate", "Cured beef strips with garlic rice and egg.", 210, "silog-pork"),
          it("gr-combo", "Grilled Combo Platter", "Inasal, BBQ skewers, liempo. Good for 2-3.", 420, "bbq-skewers"),
          it("gr-liempo", "Liempo Plate", "Grilled pork belly with soy-vinegar dip.", 195, "liempo"),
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
    lat: 14.635,
    lng: 121.074,
    cover: asset("/images/food/boba-brown-sugar.png"),
    sections: [
      {
        id: "milktea",
        title: "Milk Tea",
        items: [
          it("bh-classic", "Classic Pearl Milk Tea", "Black tea, creamy milk and chewy pearls.", 130, "boba-classic", true),
          it("bh-brown", "Brown Sugar Boba Milk Tea", "Caramelized brown sugar syrup and fresh milk.", 150, "boba-brown-sugar", true),
          it("bh-taro", "Taro Milk Tea", "Nutty taro blended with creamy milk tea.", 140, "taro-milktea"),
        ],
      },
      {
        id: "specials",
        title: "Specials",
        items: [
          it("bh-matcha", "Matcha Latte with Pearls", "Ceremonial matcha, milk and pearls.", 155, "hot-latte"),
          it("bh-winter", "Wintermelon Cheese Foam Tea", "Wintermelon tea with salted cheese foam.", 145, "cheese-foam-tea"),
        ],
      },
    ],
  },
];
