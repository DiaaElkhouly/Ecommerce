export const products = [
  {
    id: 1,
    slug: "wireless-headphones-pro",
    name: "Wireless Headphones Pro",
    price: 299.99,
    originalPrice: 399.99,
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80",
    ],
    rating: 4.8,
    reviews: 234,
    description:
      "Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals who demand the best audio experience.",
    features: [
      "Active Noise Cancellation",
      "30-Hour Battery Life",
      "Premium Sound Quality",
      "Comfortable Design",
      "Wireless Connectivity",
    ],
    inStock: true,
    discount: 25,
    featured: true,
  },
  {
    id: 2,
    slug: "smart-watch-ultra",
    name: "Smart Watch Ultra",
    price: 449.99,
    originalPrice: 599.99,
    category: "Wearables",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80",
    ],
    rating: 4.9,
    reviews: 567,
    description:
      "Advanced smartwatch with comprehensive health tracking, built-in GPS, and seamless connectivity. Track your fitness goals and stay connected on the go with this powerful wearable.",
    features: [
      "Health Monitoring",
      "GPS Navigation",
      "Water Resistant",
      "7-Day Battery",
      "Sleep Tracking",
    ],
    inStock: true,
    discount: 25,
    featured: true,
  },
  {
    id: 3,
    slug: "minimalist-backpack",
    name: "Minimalist Backpack",
    price: 89.99,
    originalPrice: null,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&q=80",
    ],
    rating: 4.7,
    reviews: 189,
    description:
      "Sleek and functional backpack designed for modern professionals. Features multiple compartments, water-resistant material, and ergonomic design for all-day comfort.",
    features: [
      "Water Resistant",
      "Laptop Compartment",
      "Ergonomic Design",
      "Premium Materials",
      "Multiple Pockets",
    ],
    inStock: true,
    discount: 0,
    featured: false,
  },
  {
    id: 4,
    slug: "portable-speaker",
    name: "Portable Speaker",
    price: 129.99,
    originalPrice: 179.99,
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80",
    ],
    rating: 4.6,
    reviews: 312,
    description:
      "360° sound with deep bass and crystal-clear highs. Perfect for outdoor adventures and home entertainment with waterproof construction.",
    features: [
      "360° Sound",
      "Waterproof",
      "12-Hour Battery",
      "Bluetooth 5.0",
      "Compact Design",
    ],
    inStock: true,
    discount: 28,
    featured: true,
  },
  {
    id: 5,
    slug: "leather-wallet",
    name: "Premium Leather Wallet",
    price: 59.99,
    originalPrice: null,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80",
    ],
    rating: 4.5,
    reviews: 145,
    description:
      "Handcrafted genuine leather wallet with RFID protection. Slim design with multiple card slots and premium craftsmanship.",
    features: [
      "Genuine Leather",
      "RFID Protection",
      "Slim Design",
      "Handcrafted",
      "8 Card Slots",
    ],
    inStock: true,
    discount: 0,
    featured: false,
  },
  {
    id: 6,
    slug: "fitness-tracker",
    name: "Fitness Tracker Band",
    price: 79.99,
    originalPrice: 99.99,
    category: "Wearables",
    image:
      "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80",
    ],
    rating: 4.4,
    reviews: 423,
    description:
      "Track your daily activity, heart rate, and sleep patterns. Stay motivated with personalized insights and achieve your fitness goals.",
    features: [
      "Heart Rate Monitor",
      "Sleep Tracking",
      "5-Day Battery",
      "Water Resistant",
      "Step Counter",
    ],
    inStock: true,
    discount: 20,
    featured: false,
  },
];

export const categories = [
  { name: "Audio", icon: "🎧", count: 2 },
  { name: "Wearables", icon: "⌚", count: 2 },
  { name: "Accessories", icon: "🎒", count: 2 },
];
