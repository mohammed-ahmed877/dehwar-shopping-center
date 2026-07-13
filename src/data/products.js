// Demo / seed data. This lets the storefront run immediately with no backend.
// Once Firebase is connected, real products from Firestore's `products`
// collection take over — see services/productService.js.

export const categories = [
  {
    id: "mobile-accessories",
    name: "Mobile Accessories",
    icon: "📱",
    blurb: "Cases, chargers, earbuds & more",
  },
  {
    id: "kitchen-items",
    name: "Kitchen Items",
    icon: "🍳",
    blurb: "Cookware, gadgets & storage",
  },
  {
    id: "food",
    name: "Food",
    icon: "🍯",
    blurb: "Pantry staples & local treats",
  },
  {
    id: "clothes",
    name: "Clothes",
    icon: "👕",
    blurb: "Everyday wear for the family",
  },
];

export const products = [
  {
    id: "p1",
    name: "MagSafe-Style Fast Wireless Charger",
    category: "mobile-accessories",
    price: 2499,
    oldPrice: 3199,
    description:
      "15W wireless charging pad with magnetic alignment, anti-slip base and overheat protection. Compatible with all Qi-enabled phones.",
    specs: ["15W max output", "Qi certified", "USB-C input", "LED indicator"],
    image:
      "https://images.unsplash.com/photo-1591290619762-c4ccb31f34a5?w=800&q=80",
    rating: 4.6,
    reviews: 128,
    stock: 42,
    featured: true,
    bestSeller: true,
  },
  {
    id: "p2",
    name: "Rugged Shockproof Phone Case",
    category: "mobile-accessories",
    price: 899,
    description:
      "Military-grade drop protection with raised bezels to protect your camera and screen. Slim enough to fit in any pocket.",
    specs: ["Drop tested to 2m", "Raised camera bezel", "Wireless charging safe"],
    image:
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80",
    rating: 4.3,
    reviews: 76,
    stock: 120,
    featured: true,
  },
  {
    id: "p3",
    name: "True Wireless Earbuds Pro",
    category: "mobile-accessories",
    price: 3499,
    oldPrice: 4999,
    description:
      "Active noise cancellation, 30-hour battery with the case, and touch controls. Comes with 3 sizes of ear tips.",
    specs: ["ANC", "30h total battery", "IPX5 water resistant", "Touch controls"],
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    rating: 4.7,
    reviews: 214,
    stock: 30,
    bestSeller: true,
    latest: true,
  },
  {
    id: "p4",
    name: "Non-Stick Cookware Set (5 Pieces)",
    category: "kitchen-items",
    price: 6499,
    description:
      "Durable non-stick coating with heat-resistant handles. Includes frying pan, wok, sauce pan and two lids.",
    specs: ["5 pieces", "Induction friendly", "Heat resistant handles"],
    image:
      "https://images.unsplash.com/photo-1584990347449-a5d9f800a783?w=800&q=80",
    rating: 4.5,
    reviews: 58,
    stock: 18,
    featured: true,
  },
  {
    id: "p5",
    name: "Electric Kettle 1.8L",
    category: "kitchen-items",
    price: 2999,
    oldPrice: 3499,
    description:
      "Rapid boil stainless steel kettle with auto shut-off and boil-dry protection. Perfect for chai and everyday use.",
    specs: ["1.8L capacity", "Auto shut-off", "Stainless steel body"],
    image:
      "https://images.unsplash.com/photo-1594213858805-9f6c6f8c8c8c?w=800&q=80",
    rating: 4.4,
    reviews: 91,
    stock: 60,
    bestSeller: true,
  },
  {
    id: "p6",
    name: "Bamboo Kitchen Organizer Set",
    category: "kitchen-items",
    price: 1799,
    description:
      "Stackable bamboo trays and dividers to keep spices, cutlery and containers neatly arranged.",
    specs: ["100% bamboo", "Stackable", "Easy to clean"],
    image:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80",
    rating: 4.2,
    reviews: 33,
    stock: 45,
    latest: true,
  },
  {
    id: "p7",
    name: "Premium Sohan Halwa (1kg)",
    category: "food",
    price: 1299,
    description:
      "Traditional Multani sohan halwa made with pure ghee, almonds and pistachios. Sealed for freshness.",
    specs: ["1kg pack", "No preservatives", "Made fresh weekly"],
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80",
    rating: 4.8,
    reviews: 152,
    stock: 80,
    featured: true,
    bestSeller: true,
  },
  {
    id: "p8",
    name: "Organic Desi Ghee (1L)",
    category: "food",
    price: 2199,
    description:
      "Slow-churned desi ghee sourced from local farms. Rich aroma and authentic taste for everyday cooking.",
    specs: ["1 litre", "100% organic", "Farm sourced"],
    image:
      "https://images.unsplash.com/photo-1626200926749-6cef8cc37b31?w=800&q=80",
    rating: 4.7,
    reviews: 97,
    stock: 55,
    latest: true,
  },
  {
    id: "p9",
    name: "Mixed Dry Fruits Box (500g)",
    category: "food",
    price: 1599,
    oldPrice: 1899,
    description:
      "A hand-picked assortment of almonds, cashews, pistachios and raisins, packed in a resealable box.",
    specs: ["500g", "Resealable box", "Premium grade"],
    image:
      "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=800&q=80",
    rating: 4.5,
    reviews: 64,
    stock: 70,
  },
  {
    id: "p10",
    name: "Unstitched Lawn 3-Piece Suit",
    category: "clothes",
    price: 3299,
    oldPrice: 4299,
    description:
      "Printed lawn fabric with embroidered dupatta. Includes shirt, trouser and dupatta pieces.",
    specs: ["3-piece unstitched", "Pure lawn", "Embroidered dupatta"],
    image:
      "https://images.unsplash.com/photo-1610030181087-5f92aeafcec1?w=800&q=80",
    rating: 4.4,
    reviews: 88,
    stock: 40,
    featured: true,
    bestSeller: true,
  },
  {
    id: "p11",
    name: "Men's Cotton Kurta",
    category: "clothes",
    price: 2499,
    description:
      "Breathable 100% cotton kurta with a mandarin collar, perfect for everyday wear or Friday prayers.",
    specs: ["100% cotton", "Mandarin collar", "Machine washable"],
    image:
      "https://images.unsplash.com/photo-1622445275576-721325763afe?w=800&q=80",
    rating: 4.3,
    reviews: 47,
    stock: 65,
    latest: true,
  },
  {
    id: "p12",
    name: "Kids Casual T-Shirt Pack (3-Pack)",
    category: "clothes",
    price: 1699,
    description:
      "Soft cotton blend t-shirts in assorted colors, built for everyday play and easy care.",
    specs: ["Pack of 3", "Cotton blend", "Machine washable"],
    image:
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80",
    rating: 4.1,
    reviews: 29,
    stock: 90,
  },
];

export const reviews = [
  {
    id: "r1",
    name: "Ayesha K.",
    city: "Karachi",
    rating: 5,
    text: "Ordered the sohan halwa and dry fruits box — arrived in 2 days, perfectly packed. Will order again for Eid gifts.",
  },
  {
    id: "r2",
    name: "Bilal A.",
    city: "Lahore",
    rating: 5,
    text: "The wireless charger works great and the site itself is fast and easy to use, even on my phone.",
  },
  {
    id: "r3",
    name: "Sana M.",
    city: "Islamabad",
    rating: 4,
    text: "Good quality cookware set for the price. Cash on delivery made it an easy first order to trust.",
  },
];

export const heroBanner = {
  headline: "Everyday Essentials, Delivered Across Pakistan",
  subtext:
    "Mobile accessories, kitchen items, food and clothes — genuine products, cash on delivery, nationwide via TCS.",
  ctaLabel: "Shop Now",
  image:
    "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1400&q=80",
};

export const DELIVERY_CHARGE = 200;
export const FREE_DELIVERY_THRESHOLD = 5000;
