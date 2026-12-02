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

const it = (
  id: string,
  name: string,
  description: string,
  price: number,
  key: string,
  n: number,
  popular = false
): MenuItem => ({
  id,
  name,
  description,
  price,
  image: img(key, n),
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
    cover: img("chicken", 3),
    sections: [
      {
        id: "chickenjoy",
        title: "Chickenjoy",
        items: [
          it("jb-c1", "1-pc Chickenjoy with Rice", "Crispy-licious juicy fried chicken with steamed rice and gravy.", 90, "chicken", 2, true),
          it("jb-c2", "2-pc Chickenjoy with Rice", "Two pieces of signature Chickenjoy, rice and a scoop of gravy.", 199, "chicken", 3),
          it("jb-c3", "2-pc Chickenjoy Solo", "Two pieces of Chickenjoy served with gravy dip.", 179, "chicken", 4),
          it("jb-c4", "8-pc Chickenjoy Bucket", "Family-size bucket of eight crispy Chickenjoy pieces.", 749, "chicken", 1, true),
          it("jb-c5", "6-pc Chickenjoy Bucket", "Six pieces of Chickenjoy with two cups of gravy.", 569, "chicken", 5),
        ],
      },
      {
        id: "jollibee-burgers",
        title: "Burgers & Sandwiches",
        items: [
          it("jb-b1", "Yumburger", "The classic beef burger with our signature creamy dressing.", 45, "burger", 1, true),
          it("jb-b2", "Cheesy Yumburger", "Beef patty with melted cheese and creamy dressing.", 60, "burger", 2),
          it("jb-b3", "Amazing Aloha Yumburger", "Beef patty, cheese and pineapple rings in a soft bun.", 115, "burger", 3),
          it("jb-b4", "Bacon Cheesy Yumburger", "Yumburger loaded with bacon strips and cheese.", 115, "burger", 4),
          it("jb-b5", "Crispy Chicken Sandwich", "Crunchy chicken fillet with mayo on a toasted bun.", 85, "chicken", 6),
          it("jb-b6", "Spicy Chicken Sandwich", "Crispy chicken fillet with a spicy kick.", 90, "chicken", 6),
        ],
      },
      {
        id: "jollibee-spaghetti",
        title: "Jolly Spaghetti & Palabok",
        items: [
          it("jb-s1", "Jolly Spaghetti", "Sweet-style spaghetti with hotdog slices and grated cheese.", 70, "noodles", 1, true),
          it("jb-s2", "Jolly Spaghetti with Drink", "Jolly Spaghetti plus a regular softdrink.", 85, "noodles", 1),
          it("jb-s3", "Chickenjoy + Jolly Spaghetti Combo", "1-pc Chickenjoy with Jolly Spaghetti and a drink.", 169, "chicken", 2),
          it("jb-s4", "Palabok Fiesta", "Rice noodles with shrimp sauce, chicharon, egg and pork.", 110, "noodles", 2),
        ],
      },
      {
        id: "jollibee-breakfast",
        title: "Breakfast (6-11 AM)",
        items: [
          it("jb-f1", "Tapsilog", "Beef tapa, garlic rice, sunny-side egg and tomato.", 115, "filipino", 3, true),
          it("jb-f2", "Longsilog", "Sweet longganisa, garlic rice and sunny-side egg.", 99, "filipino", 4),
          it("jb-f3", "Corned Beef Silog", "Corned beef with garlic rice and egg.", 105, "rice", 4),
          it("jb-f4", "Breakfast Chickenjoy", "1-pc Chickenjoy with garlic rice and gravy.", 99, "chicken", 2),
        ],
      },
      {
        id: "jollibee-pies",
        title: "Pies, Sides & Drinks",
        items: [
          it("jb-p1", "Peach Mango Pie", "Crispy golden pie filled with peach and mango.", 42, "dessert", 1, true),
          it("jb-p2", "Chocolate Sundae", "Soft-serve sundae with chocolate topping.", 45, "dessert", 2),
          it("jb-p3", "Jolly Crisscut Fries", "Crisscut fries, extra crispy.", 55, "burger", 5),
          it("jb-p4", "Buttered Corn", "Sweet corn kernels with butter.", 40, "rice", 6),
          it("jb-p5", "Softdrink (Regular)", "Ice-cold cola in a regular cup.", 35, "milktea", 5),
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
    cover: img("burger", 2),
    sections: [
      {
        id: "mcd-burgers",
        title: "Burgers",
        items: [
          it("mc-b1", "Cheeseburger", "Beef patty with melty cheese, pickles, onions, ketchup and mustard.", 89, "burger", 1, true),
          it("mc-b2", "Burger McDo", "Filipino-style burger with sweet-style sauce.", 75, "burger", 2),
          it("mc-b3", "Double Cheeseburger", "Twice the beef, twice the cheese.", 140, "burger", 3),
          it("mc-b4", "Big Mac", "Two beef patties, special sauce, lettuce and cheese on a sesame bun.", 199, "burger", 4, true),
          it("mc-b5", "Quarter Pounder with Cheese", "A quarter pound of beef with two slices of cheese.", 219, "burger", 5),
        ],
      },
      {
        id: "mcd-chicken",
        title: "Chicken & Nuggets",
        items: [
          it("mc-c1", "McChicken Sandwich", "Crispy chicken fillet with shredded lettuce and mayo.", 115, "chicken", 1, true),
          it("mc-c2", "Crispy Chicken Sandwich", "Golden crispy fillet sandwich.", 110, "chicken", 2),
          it("mc-c3", "McSpicy", "Extra-crispy fillet with spicy mayo.", 135, "chicken", 3),
          it("mc-c4", "6-pc Chicken McNuggets", "Six bite-sized nuggets with your choice of dip.", 135, "chicken", 4, true),
          it("mc-c5", "10-pc Chicken McNuggets", "Ten McNuggets with two dips.", 195, "chicken", 5),
        ],
      },
      {
        id: "mcd-fries",
        title: "Fries & Sides",
        items: [
          it("mc-f1", "Fries (Small)", "World-famous fries, lightly salted.", 50, "burger", 6),
          it("mc-f2", "Fries (Medium)", "The medium box of world-famous fries.", 65, "burger", 6),
          it("mc-f3", "Fries (Large)", "The large box of world-famous fries.", 85, "burger", 6, true),
          it("mc-f4", "Hash Brown", "Golden, crispy breakfast hash brown.", 35, "burger", 6),
          it("mc-f5", "McShare Fries", "Big box of fries to share.", 105, "burger", 6),
        ],
      },
      {
        id: "mcd-breakfast",
        title: "Breakfast (6-11 AM)",
        items: [
          it("mc-e1", "Egg McMuffin", "Toasted English muffin, egg and cheese.", 95, "burger", 3),
          it("mc-e2", "Sausage McMuffin with Egg", "Sausage patty, egg and cheese on a muffin.", 105, "burger", 3),
          it("mc-e3", "Hotcakes (2 pc)", "Two fluffy hotcakes with butter and syrup.", 70, "dessert", 5),
          it("mc-e4", "Sausage Platter with Rice", "Sausage patties served with steamed rice.", 99, "rice", 2),
        ],
      },
      {
        id: "mcd-desserts",
        title: "Desserts & Drinks",
        items: [
          it("mc-d1", "McFlurry with Oreo", "Vanilla soft-serve blended with Oreo pieces.", 65, "dessert", 4, true),
          it("mc-d2", "Hot Fudge Sundae", "Soft-serve with hot fudge topping.", 45, "dessert", 6),
          it("mc-d3", "Coke (Medium)", "Ice-cold Coca-Cola.", 55, "milktea", 5),
          it("mc-d4", "Iced Latte", "Espresso, milk and ice.", 90, "coffee", 1),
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
    cover: img("chicken", 4),
    sections: [
      {
        id: "kfc-original",
        title: "Original Recipe Chicken",
        items: [
          it("kfc-1", "1-pc Chicken Meal", "One piece of the Colonel's Original Recipe with rice and drink.", 105, "chicken", 4, true),
          it("kfc-2", "2-pc Chicken Meal", "Two pieces of Original Recipe chicken with rice.", 179, "chicken", 5, true),
          it("kfc-3", "3-pc Chicken Meal", "Three pieces of finger-lickin' chicken with rice.", 245, "chicken", 6),
          it("kfc-4", "8-pc Chicken Bucket", "Bucket of eight, Original Recipe.", 649, "chicken", 1),
          it("kfc-5", "Hot & Crispy 2-pc", "Two pieces of Hot & Crispy spicy chicken.", 185, "chicken", 3),
        ],
      },
      {
        id: "kfc-burgers",
        title: "Burgers & Wraps",
        items: [
          it("kfc-6", "Zinger", "Spicy crispy chicken fillet with lettuce and mayo.", 125, "chicken", 6, true),
          it("kfc-7", "KFC Twister", "Crispy strips, lettuce and mayo rolled in a warm tortilla.", 135, "chicken", 2),
          it("kfc-8", "Chicken Sandwich", "Classic crispy chicken sandwich.", 115, "chicken", 4),
          it("kfc-9", "Zinger Double Down", "Two chicken fillets instead of buns, with cheese and bacon.", 165, "chicken", 5),
        ],
      },
      {
        id: "kfc-sides",
        title: "Sides & Drinks",
        items: [
          it("kfc-10", "Mashed Potato", "Creamy mashed potato with gravy.", 45, "rice", 6),
          it("kfc-11", "Coleslaw", "Fresh cabbage coleslaw.", 45, "rice", 5),
          it("kfc-12", "Fries (Regular)", "Golden seasoned fries.", 55, "burger", 6),
          it("kfc-13", "Coke (Regular)", "Ice-cold Coca-Cola.", 35, "milktea", 5),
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
    cover: img("burger", 5),
    sections: [
      {
        id: "bk-whopper",
        title: "Whopper Collection",
        items: [
          it("bk-1", "Whopper", "Flame-grilled beef patty with tomatoes, lettuce, mayo, pickles and onions.", 179, "burger", 5, true),
          it("bk-2", "Whopper Jr.", "The junior version of the flame-grilled classic.", 99, "burger", 1),
          it("bk-3", "Double Whopper", "Double flame-grilled beef patties with all the fixings.", 269, "burger", 2),
          it("bk-4", "Bacon King", "Beef patty piled with crispy bacon and cheese.", 235, "burger", 3, true),
          it("bk-5", "Whopper Jr. Meal", "Whopper Jr. with fries and a drink.", 149, "burger", 4),
        ],
      },
      {
        id: "bk-chicken",
        title: "Chicken & Sides",
        items: [
          it("bk-6", "Chicken Royale", "Crispy chicken fillet with lettuce and mayo.", 139, "chicken", 2),
          it("bk-7", "Crispy Chicken Jr.", "Junior crispy chicken sandwich.", 89, "chicken", 3),
          it("bk-8", "Onion Rings", "Crispy golden onion rings.", 69, "burger", 6),
          it("bk-9", "King Fries (Large)", "Thick-cut golden fries.", 75, "burger", 6),
        ],
      },
      {
        id: "bk-desserts",
        title: "Desserts",
        items: [
          it("bk-10", "Hershey's Sundae Pie", "Chocolate cream pie on a chocolate cookie crust.", 85, "dessert", 2, true),
          it("bk-11", "Sundae", "Soft-serve sundae with chocolate syrup.", 45, "dessert", 3),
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
    cover: img("burger", 6),
    sections: [
      {
        id: "wd-burgers",
        title: "Signature Burgers",
        items: [
          it("wd-1", "Dave's Single", "Cheese, crispy lettuce, tomato, pickles and onion on a fresh beef patty.", 165, "burger", 6, true),
          it("wd-2", "Dave's Double", "Two fresh beef patties with all the toppings.", 225, "burger", 2),
          it("wd-3", "Baconator", "Two beef patties, six strips of bacon and cheese.", 255, "burger", 3, true),
          it("wd-4", "Son of Baconator", "Two smaller patties with bacon and cheese.", 199, "burger", 4),
        ],
      },
      {
        id: "wd-chicken",
        title: "Chicken & Sides",
        items: [
          it("wd-5", "Spicy Chicken Sandwich", "Breaded spicy chicken fillet with lettuce, tomato and mayo.", 165, "chicken", 3),
          it("wd-6", "Crispy Fries (Medium)", "Natural-cut fries with sea salt.", 75, "burger", 5),
          it("wd-7", "4-pc Chicken Nuggets", "Crispy nuggets with your choice of dip.", 99, "chicken", 4),
          it("wd-8", "Baked Potato with Sour Cream & Chives", "Fluffy baked potato loaded with sour cream and chives.", 95, "rice", 1),
        ],
      },
      {
        id: "wd-frosty",
        title: "Frosty & Drinks",
        items: [
          it("wd-9", "Chocolate Frosty", "The iconic Frosty — not a shake, not ice cream.", 65, "dessert", 5, true),
          it("wd-10", "Vanilla Frosty", "The classic vanilla Frosty.", 65, "dessert", 6),
          it("wd-11", "Coke (Medium)", "Ice-cold Coca-Cola.", 50, "milktea", 5),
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
    cover: img("filipino", 2),
    sections: [
      {
        id: "ck-chaofan",
        title: "Chao Fan",
        items: [
          it("ck-1", "Beef Chao Fan", "Fried rice with beef, egg and vegetables.", 89, "rice", 2, true),
          it("ck-2", "Bacon Chao Fan", "Fried rice with bacon bits and egg.", 95, "rice", 3),
          it("ck-3", "Salted Fish Chao Fan", "Fried rice with salted fish and chicken.", 85, "rice", 4),
          it("ck-4", "Yangchow Fried Rice", "Classic yangchow fried rice with shrimp and pork.", 99, "rice", 5),
        ],
      },
      {
        id: "ck-lauriat",
        title: "Lauriat & Mains",
        items: [
          it("ck-5", "Beef Wonton Lauriat", "Full meal with beef wonton mami, rice, siomai and dessert.", 179, "noodles", 2, true),
          it("ck-6", "Sweet & Sour Pork Lauriat", "Sweet and sour pork with rice, lumpia and dessert.", 165, "filipino", 2),
          it("ck-7", "Braised Beef Noodle Soup", "Slow-braised beef with egg noodles in rich broth.", 155, "noodles", 3),
          it("ck-8", "Beef Wonton Mami", "Noodle soup with beef and wontons.", 129, "noodles", 4),
        ],
      },
      {
        id: "ck-dimsum",
        title: "Dimsum",
        items: [
          it("ck-9", "Siopao Asado", "Steamed bun with sweet asado pork filling.", 55, "filipino", 3, true),
          it("ck-10", "Siopao Bola-Bola", "Steamed bun with meatball and egg filling.", 60, "filipino", 4),
          it("ck-11", "Buchi (2 pc)", "Sesame-coated glutinous rice balls with red bean filling.", 50, "dessert", 3),
        ],
      },
      {
        id: "ck-desserts",
        title: "Desserts & Drinks",
        items: [
          it("ck-12", "Halo-Halo", "Shaved ice, sweet beans, leche flan and ice cream.", 89, "dessert", 4, true),
          it("ck-13", "Nido Real Ice Cream Sundae", "Vanilla ice cream sundae with toppings.", 55, "dessert", 5),
          it("ck-14", "Softdrink (Regular)", "Ice-cold cola in a regular cup.", 35, "milktea", 4),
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
    cover: img("rice", 3),
    sections: [
      {
        id: "mi-inasal",
        title: "Chicken Inasal",
        items: [
          it("mi-1", "Paa (Chicken Leg) Solo", "Charcoal-grilled chicken leg with sinamak and chicken oil.", 129, "rice", 3, true),
          it("mi-2", "Paa Meal with Rice", "Paa inasal served with rice and chicken oil.", 149, "rice", 4, true),
          it("mi-3", "Pecho (Chicken Breast) Solo", "Grilled chicken breast quarter.", 179, "rice", 1),
          it("mi-4", "Pecho Meal with Rice", "Pecho inasal with rice, sinamak and chicken oil.", 209, "rice", 2),
          it("mi-5", "Extra Rice", "One cup of steamed rice.", 30, "rice", 6),
        ],
      },
      {
        id: "mi-grills",
        title: "Grills & Sizzling",
        items: [
          it("mi-6", "Sizzling Sisig", "Sizzling pork sisig with calamansi and chili.", 149, "filipino", 4, true),
          it("mi-7", "Pork BBQ Skewers (2 pc) with Rice", "Sweet-marinated grilled pork skewers.", 185, "rice", 5),
        ],
      },
      {
        id: "mi-desserts",
        title: "Desserts & More",
        items: [
          it("mi-8", "Halo-Halo", "Classic halo-halo with ube, beans and ice cream.", 79, "dessert", 6),
          it("mi-9", "Palabok", "Palabok with chicharon and egg.", 99, "noodles", 5),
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
    cover: img("pizza", 3),
    sections: [
      {
        id: "gw-pizza",
        title: "Pizza",
        items: [
          it("gw-1", "Hawaiian Overload", "Ham and pineapple on a cheesy pizza.", 189, "pizza", 3, true),
          it("gw-2", "Pepperoni Crispy Thins", "Thin-crust pizza with pepperoni and cheese.", 199, "pizza", 4),
          it("gw-3", "Double Cheese Meltdown", "Loaded with double mozzarella and cheddar.", 199, "pizza", 2),
          it("gw-4", "Barkada Size Hawaiian Overload", "Big 12-inch Hawaiian pizza for sharing.", 399, "pizza", 5, true),
        ],
      },
      {
        id: "gw-pasta",
        title: "Pasta & Chicken",
        items: [
          it("gw-6", "Lasagna Supreme", "Layered pasta with meat sauce and cheese.", 155, "noodles", 6, true),
          it("gw-7", "Creamy Carbonara", "Creamy white-sauce carbonara with bacon.", 135, "noodles", 1),
          it("gw-8", "1-pc Crispy Chicken with Rice", "Greenwich crispy fried chicken with rice.", 99, "chicken", 2),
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
    cover: img("pizza", 2),
    sections: [
      {
        id: "ph-pan",
        title: "Pan Pizza",
        items: [
          it("ph-1", "Personal Pan Pizza", "Personal-size pan pizza with your choice of flavor.", 199, "pizza", 1, true),
          it("ph-2", "Medium Pan Pizza — Hawaiian", "Classic Hawaiian on the Original Pan.", 449, "pizza", 3),
          it("ph-3", "Large Pan Pizza — Meat Lovers", "Loaded with ham, beef, pepperoni and sausage.", 599, "pizza", 4, true),
          it("ph-4", "Large Stuffed Crust — Super Supreme", "Cheese-stuffed crust with the works.", 649, "pizza", 5),
        ],
      },
      {
        id: "ph-sides",
        title: "Sides & Pasta",
        items: [
          it("ph-6", "Breadsticks (5 pc)", "Garlic breadsticks with dip.", 149, "pizza", 6),
          it("ph-7", "Chicken Wings (6 pc)", "Tossed in your choice of sauce.", 249, "chicken", 3),
          it("ph-8", "Creamy Bacon Carbonara", "Creamy carbonara with bacon bits.", 199, "noodles", 2),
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
    cover: img("chicken", 5),
    sections: [
      {
        id: "pp-chicken",
        title: "Louisiana Chicken",
        items: [
          it("pp-1", "1-pc Fried Chicken with Rice", "Marinated 12 hours, hand-breaded fried chicken.", 135, "chicken", 5, true),
          it("pp-2", "2-pc Fried Chicken Meal", "Two pieces with rice and a drink.", 225, "chicken", 6),
          it("pp-3", "8-pc Family Box", "Eight pieces of Louisiana-style chicken.", 799, "chicken", 1, true),
        ],
      },
      {
        id: "pp-sandwiches",
        title: "Sandwiches & Tenders",
        items: [
          it("pp-4", "Chicken Sandwich (Classic)", "The famous crispy chicken sandwich with pickles.", 165, "chicken", 2, true),
          it("pp-5", "Chicken Sandwich (Spicy)", "Spicy mayo version of the famous sandwich.", 165, "chicken", 3),
          it("pp-6", "Cajun Tenders (5 pc)", "Hand-breaded tenders with cajun seasonings.", 215, "chicken", 4),
        ],
      },
      {
        id: "pp-sides",
        title: "Sides",
        items: [
          it("pp-7", "Buttermilk Biscuit", "Flaky buttermilk biscuit.", 55, "burger", 2),
          it("pp-8", "Cajun Fries (Regular)", "Crispy fries with cajun seasoning.", 85, "burger", 6),
          it("pp-9", "Mashed Potato with Cajun Gravy", "Creamy mashed potato with cajun gravy.", 75, "rice", 6),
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
    cover: img("pizza", 5),
    sections: [
      {
        id: "sh-pizza",
        title: "Pizza",
        items: [
          it("sh-1", "Manager's Choice (Medium)", "Ham, pepperoni, salami, mushrooms, peppers and onions.", 349, "pizza", 5, true),
          it("sh-2", "Shakey's Special (Medium)", "Loaded meat and veggie special.", 399, "pizza", 4),
          it("sh-3", "Pepperoni Fiesta (Medium)", "Double pepperoni and mozzarella.", 349, "pizza", 2),
          it("sh-4", "Cheese & Mushroom (Medium)", "Mushrooms and double cheese.", 329, "pizza", 6),
        ],
      },
      {
        id: "sh-chicken",
        title: "Chicken & Mojos",
        items: [
          it("sh-5", "Bucket of Chicken (6 pc)", "Six pieces of golden fried chicken.", 549, "chicken", 1, true),
          it("sh-6", "Mojo Potatoes (5 pc)", "The famous breaded potato slices.", 149, "burger", 5),
          it("sh-7", "Crispy Chicken (2 pc) with Rice", "Golden fried chicken with rice.", 199, "chicken", 3),
        ],
      },
      {
        id: "sh-pasta",
        title: "Pasta",
        items: [
          it("sh-8", "Baked Creamy Carbonara", "Oven-baked creamy carbonara.", 155, "noodles", 4),
          it("sh-9", "Spaghetti with Meatballs", "Spaghetti topped with meatballs and tomato sauce.", 175, "noodles", 6),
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
    cover: img("coffee", 2),
    sections: [
      {
        id: "sb-frap",
        title: "Frappuccino Blended",
        items: [
          it("sb-1", "Caramel Frappuccino (Tall)", "Caramel, milk and ice blended with coffee.", 180, "coffee", 6, true),
          it("sb-2", "Mocha Frappuccino (Tall)", "Chocolate and coffee blended with ice.", 180, "coffee", 4),
          it("sb-3", "Java Chip Frappuccino (Tall)", "Coffee blended with chocolate chips.", 190, "coffee", 5),
        ],
      },
      {
        id: "sb-espresso",
        title: "Espresso & Brewed",
        items: [
          it("sb-4", "Caffè Latte (Tall)", "Espresso with steamed milk.", 170, "coffee", 1, true),
          it("sb-5", "Caramel Macchiato (Tall)", "Vanilla, milk, espresso and caramel drizzle.", 185, "coffee", 2, true),
          it("sb-6", "Americano (Tall)", "Espresso shots with hot water.", 150, "coffee", 3),
        ],
      },
      {
        id: "sb-food",
        title: "Bakes & Snacks",
        items: [
          it("sb-7", "Blueberry Cheesecake", "Creamy cheesecake with blueberry topping.", 195, "dessert", 1, true),
          it("sb-8", "Chocolate Chip Cookie", "Soft-baked cookie with chocolate chips.", 110, "dessert", 2),
          it("sb-9", "Ham & Cheese Croissant", "Buttery croissant with ham and cheese.", 145, "burger", 2),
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
    cover: img("chicken", 1),
    sections: [
      {
        id: "bestsellers",
        title: "Bestsellers",
        items: [
          it("kc-bucket", "8-pc Chicken Bucket", "Eight pieces of our signature crispy fried chicken. Good for 3-4.", 549, "chicken", 1, true),
          it("kc-2pc", "2-pc Chicken with Rice", "Two pieces of crispy chicken with steamed rice and gravy.", 149, "chicken", 2, true),
          it("kc-wings", "6-pc Spicy Chicken Wings", "Tossed in our house-made spicy glaze. Extra napkins included.", 289, "chicken", 4),
        ],
      },
      {
        id: "combos",
        title: "Combos & Sandwiches",
        items: [
          it("kc-feast", "Family Feast Combo", "8-pc chicken, 4 rice, mashed potato and coleslaw.", 899, "chicken", 5),
          it("kc-tenders", "5-pc Chicken Tenders", "Hand-breaded tenders with honey mustard dip.", 249, "chicken", 3),
          it("kc-sandwich", "Crispy Chicken Sandwich", "Crispy fillet, pickles and mayo on a toasted bun.", 169, "chicken", 6),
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
    cover: img("burger", 1),
    sections: [
      {
        id: "bestsellers",
        title: "Bestsellers",
        items: [
          it("bj-classic", "Classic Cheeseburger", "Juicy beef patty, cheddar, lettuce, tomato and our secret sauce.", 159, "burger", 1, true),
          it("bj-smash", "Double Smash Burger", "Two smashed patties with double cheese and caramelized onions.", 259, "burger", 2, true),
          it("bj-bacon", "Bacon Mushroom Melt", "Beef patty topped with bacon, sauteed mushrooms and melted cheese.", 219, "burger", 3),
        ],
      },
      {
        id: "sides",
        title: "Sides & Combos",
        items: [
          it("bj-fries", "Crispy Fries (Large)", "Golden fries lightly salted. Best eaten straight from the bag.", 99, "burger", 4),
          it("bj-combo", "Junction Meal Combo", "Cheeseburger, large fries and a drink.", 299, "burger", 5),
          it("bj-deluxe", "Junction Deluxe Burger", "Double patties, egg, cheese and house BBQ sauce.", 199, "burger", 6),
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
    cover: img("pizza", 1),
    sections: [
      {
        id: "bestsellers",
        title: "Bestsellers",
        items: [
          it("np-pepperoni", 'Pepperoni Classica 10"', "Wood-fired pizza loaded with pepperoni and mozzarella.", 449, "pizza", 1, true),
          it("np-meat", 'Meat Lovers 12"', "Ham, bacon, pepperoni, sausage and extra cheese.", 599, "pizza", 4),
          it("np-hawaiian", 'Hawaiian Overload 10"', "Ham and double pineapple on our classic dough.", 469, "pizza", 3),
        ],
      },
      {
        id: "classic",
        title: "Classic & Sides",
        items: [
          it("np-margherita", 'Margherita 10"', "San Marzano tomato, fresh mozzarella and basil.", 399, "pizza", 2),
          it("np-garlic", "Garlic Cheesy Bread", "Freshly baked bread with garlic butter and melted cheese.", 169, "pizza", 5),
          it("np-formaggi", 'Quattro Formaggi 10"', "Mozzarella, gorgonzola, fontina and parmesan.", 479, "pizza", 6),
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
    cover: img("sushi", 1),
    sections: [
      {
        id: "rolls",
        title: "Signature Rolls",
        items: [
          it("ss-salmon", "Salmon Aburi Roll 8pc", "Torched salmon, mayo drizzle and spring onion.", 380, "sushi", 1, true),
          it("ss-california", "California Maki 8pc", "Crab stick, cucumber, avocado and tobiko.", 260, "sushi", 2, true),
          it("ss-ebi", "Ebi Tempura Roll", "Crispy shrimp tempura rolled with sushi rice.", 340, "sushi", 4),
        ],
      },
      {
        id: "bowls",
        title: "Bowls & Platters",
        items: [
          it("ss-sashimi", "Sashimi Platter", "Chef's daily selection of fresh sashimi.", 580, "sushi", 3),
          it("ss-chirashi", "Chirashi Don", "Assorted sashimi over seasoned sushi rice.", 420, "sushi", 5),
          it("ss-set", "Mixed Sushi Set", "Nigiri and maki assortment with wasabi and soy.", 450, "sushi", 6),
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
    cover: img("filipino", 1),
    sections: [
      {
        id: "bahay",
        title: "Lutong Bahay",
        items: [
          it("al-adobo", "Chicken Adobo with Rice", "Slow-braised chicken in soy, vinegar and garlic.", 139, "filipino", 1, true),
          it("al-sinigang", "Sinigang na Baboy", "Pork in sour tamarind broth with vegetables.", 189, "filipino", 2),
          it("al-kare", "Kare-Kare Good for 2", "Oxtail in peanut sauce with bagoong.", 389, "filipino", 5),
        ],
      },
      {
        id: "silog",
        title: "Silog & Crunchy",
        items: [
          it("al-tapsi", "Tapsilog", "Beef tapa, garlic rice and sunny-side egg.", 159, "filipino", 3, true),
          it("al-lechon", "Lechon Kawali Plate", "Crispy pork belly with rice and lechon sauce.", 199, "filipino", 4),
          it("al-lumpia", "Lumpiang Shanghai 10pc", "Crunchy pork spring rolls with sweet chili dip.", 129, "filipino", 6),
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
    cover: img("coffee", 1),
    sections: [
      {
        id: "coffee",
        title: "Coffee",
        items: [
          it("bc-iced-latte", "Iced Caramel Latte", "Double espresso, milk and house caramel over ice.", 145, "coffee", 1, true),
          it("bc-spanish", "Spanish Latte", "Espresso, milk and condensed milk. Sweet and strong.", 140, "coffee", 2),
          it("bc-americano", "Hot Americano", "Two shots of espresso topped with hot water.", 110, "coffee", 3),
        ],
      },
      {
        id: "special",
        title: "Cold & Special",
        items: [
          it("bc-coldbrew", "Cold Brew Bottle", "Steeped 18 hours. Smooth, bold and less acidic.", 155, "coffee", 4),
          it("bc-cappuccino", "Cappuccino", "Classic espresso with steamed milk and thick foam.", 135, "coffee", 5),
          it("bc-mocha", "White Mocha Frappe", "White chocolate, espresso and whipped cream.", 165, "coffee", 6),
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
    cover: img("dessert", 1),
    sections: [
      {
        id: "cakes",
        title: "Signature Cakes",
        items: [
          it("sr-fudge", "Chocolate Fudge Cake Slice", "Rich chocolate layers with fudge frosting.", 135, "dessert", 1, true),
          it("sr-forest", "Black Forest Slice", "Cherry and cream on chocolate sponge.", 125, "dessert", 2),
          it("sr-cheesecake", "New York Cheesecake", "Creamy baked cheesecake on a graham base.", 155, "dessert", 3),
        ],
      },
      {
        id: "boxes",
        title: "Boxes & Slices",
        items: [
          it("sr-brownie", "Brownie Box of 6", "Fudgy brownies packed in a gift box.", 220, "dessert", 4),
          it("sr-loaf", "Moist Choco Loaf", "Soft chocolate loaf, great with coffee.", 180, "dessert", 5),
          it("sr-velvet", "Red Velvet Slice", "Classic red velvet with cream cheese frosting.", 140, "dessert", 6),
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
    cover: img("noodles", 1),
    sections: [
      {
        id: "ramen",
        title: "Ramen",
        items: [
          it("nr-tonkotsu", "Tonkotsu Ramen", "Creamy pork broth, chashu, egg and noodles.", 280, "noodles", 1, true),
          it("nr-tantanmen", "Spicy Tantanmen", "Sesame-chili broth with minced pork.", 290, "noodles", 3),
        ],
      },
      {
        id: "bowls",
        title: "Bowls & Sides",
        items: [
          it("nr-wanton", "Beef Wanton Noodle Soup", "Beef broth, wanton dumplings and egg noodles.", 230, "noodles", 2),
          it("nr-stirfry", "Stir-Fry Noodles with Chicken", "Wok-tossed noodles, chicken and vegetables.", 220, "noodles", 4),
          it("nr-gyoza", "Pan-Fried Gyoza 5pc", "Crispy-bottom dumplings with dipping sauce.", 160, "noodles", 5),
          it("nr-mami", "Mami Classic", "Filipino-style chicken noodle soup.", 180, "noodles", 6),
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
    cover: img("rice", 1),
    sections: [
      {
        id: "inasal",
        title: "Inasal & BBQ",
        items: [
          it("gr-inasal", "Chicken Inasal Plate", "Charcoal-grilled chicken with atchara and rice.", 175, "rice", 1, true),
          it("gr-bbq", "Pork BBQ Skewers with Rice", "Two sweet-marinated skewers with garlic rice.", 185, "rice", 2),
        ],
      },
      {
        id: "plates",
        title: "Rice Plates",
        items: [
          it("gr-bangus", "Grilled Bangus Meal", "Milkfish marinated and grilled, with rice.", 199, "rice", 3),
          it("gr-tapa", "Beef Tapa Plate", "Cured beef strips with garlic rice and egg.", 210, "rice", 4),
          it("gr-combo", "Grilled Combo Platter", "Inasal, BBQ skewers, liempo. Good for 2-3.", 420, "rice", 5),
          it("gr-liempo", "Liempo Plate", "Grilled pork belly with soy-vinegar dip.", 195, "rice", 6),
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
    cover: img("milktea", 1),
    sections: [
      {
        id: "milktea",
        title: "Milk Tea",
        items: [
          it("bh-classic", "Classic Pearl Milk Tea", "Black tea, creamy milk and chewy pearls.", 130, "milktea", 1, true),
          it("bh-brown", "Brown Sugar Boba Milk Tea", "Caramelized brown sugar syrup and fresh milk.", 150, "milktea", 2, true),
          it("bh-taro", "Taro Milk Tea", "Nutty taro blended with creamy milk tea.", 140, "milktea", 3),
        ],
      },
      {
        id: "specials",
        title: "Specials",
        items: [
          it("bh-matcha", "Matcha Latte with Pearls", "Ceremonial matcha, milk and pearls.", 155, "milktea", 4),
          it("bh-winter", "Wintermelon Cheese Foam Tea", "Wintermelon tea with salted cheese foam.", 145, "milktea", 5),
        ],
      },
    ],
  },
];
