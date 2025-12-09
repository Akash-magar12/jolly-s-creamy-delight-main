import strawberryScoop from "@/assets/strawberry-scoop.jpg";
import mintScoop from "@/assets/mint-scoop.jpg";
import vanillaScoop from "@/assets/vanilla-scoop.jpg";
import chocolateScoop from "@/assets/chocolate-scoop.jpg";
import sundae from "@/assets/sundae.jpg";
import familyPack from "@/assets/family-pack.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: "scoops" | "cones" | "sundaes" | "family-packs" | "seasonal";
  badge?: "bestseller" | "new" | "limited";
  calories?: number;
  allergens?: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Strawberry Dreams",
    description: "Fresh strawberries blended into creamy perfection with real fruit pieces",
    price: 4.99,
    image: strawberryScoop,
    category: "scoops",
    badge: "bestseller",
    calories: 180,
    allergens: ["milk"],
  },
  {
    id: "2",
    name: "Mint Chocolate Bliss",
    description: "Cool mint with premium Belgian chocolate chips for the perfect crunch",
    price: 5.49,
    image: mintScoop,
    category: "scoops",
    badge: "new",
    calories: 220,
    allergens: ["milk", "soy"],
  },
  {
    id: "3",
    name: "Vanilla Caramel Swirl",
    description: "Madagascar vanilla bean ice cream with house-made salted caramel ribbons",
    price: 5.29,
    image: vanillaScoop,
    category: "scoops",
    calories: 210,
    allergens: ["milk"],
  },
  {
    id: "4",
    name: "Belgian Chocolate Heaven",
    description: "Rich, velvety chocolate made with 70% Belgian cocoa and chocolate sauce",
    price: 5.49,
    image: chocolateScoop,
    category: "scoops",
    calories: 250,
    allergens: ["milk", "soy"],
  },
  {
    id: "5",
    name: "Classic Waffle Cone",
    description: "Fresh-baked waffle cone with your choice of two premium scoops",
    price: 7.99,
    image: strawberryScoop,
    category: "cones",
    badge: "bestseller",
    calories: 380,
    allergens: ["milk", "wheat", "eggs"],
  },
  {
    id: "6",
    name: "Chocolate Dipped Cone",
    description: "Crispy waffle cone dipped in Belgian chocolate with sprinkles",
    price: 8.99,
    image: chocolateScoop,
    category: "cones",
    calories: 420,
    allergens: ["milk", "wheat", "eggs", "soy"],
  },
  {
    id: "7",
    name: "Jolly's Classic Sundae",
    description: "Three scoops, whipped cream, cherries, and your choice of toppings",
    price: 12.99,
    image: sundae,
    category: "sundaes",
    badge: "bestseller",
    calories: 580,
    allergens: ["milk", "wheat"],
  },
  {
    id: "8",
    name: "Brownie Explosion",
    description: "Warm brownie topped with ice cream, hot fudge, and walnuts",
    price: 14.99,
    image: sundae,
    category: "sundaes",
    badge: "new",
    calories: 720,
    allergens: ["milk", "wheat", "eggs", "nuts"],
  },
  {
    id: "9",
    name: "Family Fun Pack (1L)",
    description: "One liter of your favorite flavor, perfect for sharing with loved ones",
    price: 18.99,
    image: familyPack,
    category: "family-packs",
    calories: 1800,
    allergens: ["milk"],
  },
  {
    id: "10",
    name: "Party Pack (2L)",
    description: "Two liters of deliciousness - great for parties and gatherings",
    price: 32.99,
    image: familyPack,
    category: "family-packs",
    badge: "bestseller",
    calories: 3600,
    allergens: ["milk"],
  },
  {
    id: "11",
    name: "Pumpkin Spice Delight",
    description: "Limited edition autumn favorite with real pumpkin and warm spices",
    price: 6.49,
    image: vanillaScoop,
    category: "seasonal",
    badge: "limited",
    calories: 200,
    allergens: ["milk"],
  },
  {
    id: "12",
    name: "Peppermint Wonderland",
    description: "Festive peppermint swirl with candy cane pieces - holiday special!",
    price: 6.49,
    image: mintScoop,
    category: "seasonal",
    badge: "limited",
    calories: 190,
    allergens: ["milk"],
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Food Blogger",
    content: "Jolly's Ice Cream is hands down the best I've ever tasted! The Strawberry Dreams takes me back to summer days at grandma's house. Absolutely divine!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Regular Customer",
    content: "We order the Family Fun Pack every weekend. Our kids absolutely love the variety and the quality is consistently amazing. Worth every penny!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    role: "Event Planner",
    content: "I've used Jolly's for multiple corporate events and weddings. Their bulk order service is professional, delicious, and always a hit with guests!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    id: "4",
    name: "David Park",
    role: "Franchise Owner",
    content: "Partnering with Jolly's was the best business decision I ever made. Their support system is incredible and customers love the product.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
];

export interface GalleryItem {
  id: string;
  type: "image" | "video";
  src: string;
  thumbnail?: string;
  alt: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    type: "image",
    src: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=800",
    alt: "Colorful ice cream scoops",
  },
  {
    id: "2",
    type: "image",
    src: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800",
    alt: "Rainbow ice cream cone",
  },
  {
    id: "3",
    type: "image",
    src: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800",
    alt: "Ice cream sundae with toppings",
  },
  {
    id: "4",
    type: "image",
    src: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=800",
    alt: "Chocolate ice cream close-up",
  },
  {
    id: "5",
    type: "image",
    src: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=800",
    alt: "Ice cream being served",
  },
  {
    id: "6",
    type: "image",
    src: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=800",
    alt: "Artisanal ice cream display",
  },
];

export const instagramPosts = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=400&fit=crop",
    likes: 1234,
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop",
    likes: 892,
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop",
    likes: 2103,
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&h=400&fit=crop",
    likes: 756,
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=400&h=400&fit=crop",
    likes: 1567,
  },
  {
    id: "6",
    image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&h=400&fit=crop",
    likes: 934,
  },
];

export const awards = [
  { name: "Best Ice Cream 2024", organization: "Food & Beverage Awards" },
  { name: "Excellence in Quality", organization: "Dairy Council" },
  { name: "Customer Choice Award", organization: "Local Business Association" },
  { name: "ISO 22000 Certified", organization: "Food Safety Standards" },
];

export const factoryFeatures = [
  {
    title: "Premium Ingredients",
    description: "We source only the finest ingredients from trusted farms and suppliers worldwide",
    icon: "leaf",
  },
  {
    title: "Hygiene Excellence",
    description: "State-of-the-art facilities meeting the highest international hygiene standards",
    icon: "sparkles",
  },
  {
    title: "Handcrafted Love",
    description: "Every batch is made with care by our expert ice cream artisans",
    icon: "heart",
  },
  {
    title: "Flash Freezing",
    description: "Advanced flash-freezing technology locks in freshness and flavor",
    icon: "snowflake",
  },
];
