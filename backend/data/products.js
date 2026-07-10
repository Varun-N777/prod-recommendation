const products = [
  {
    id: 1,
    name: "Pixel 8 Pro",
    category: "Phones",
    brand: "Google",
    price: 999,
    description: "The latest Google flagship phone with advanced AI camera features and a stunning display.",
    features: ["6.7-inch OLED", "Tensor G3 chip", "50MP main camera", "All-day battery"],
    imageUrl: "https://via.placeholder.com/200?text=Pixel+8+Pro",
    rating: 4.8
  },
  {
    id: 2,
    name: "iPhone 15",
    category: "Phones",
    brand: "Apple",
    price: 799,
    description: "Apple's essential smartphone with Dynamic Island and a 48MP main camera.",
    features: ["6.1-inch OLED", "A16 Bionic chip", "USB-C", "All-day battery"],
    imageUrl: "https://via.placeholder.com/200?text=iPhone+15",
    rating: 4.7
  },
  {
    id: 3,
    name: "Galaxy A54",
    category: "Phones",
    brand: "Samsung",
    price: 449,
    description: "A solid mid-range phone offering great battery life and a colorful display under $500.",
    features: ["6.4-inch AMOLED", "Exynos 1380", "50MP camera", "IP67 water resistance"],
    imageUrl: "https://via.placeholder.com/200?text=Galaxy+A54",
    rating: 4.5
  },
  {
    id: 4,
    name: "MacBook Air M3",
    category: "Laptops",
    brand: "Apple",
    price: 1099,
    description: "Incredibly thin and light laptop with the powerful M3 chip for everyday tasks and more.",
    features: ["13.6-inch Liquid Retina", "M3 chip", "Up to 18 hours battery", "1080p FaceTime HD camera"],
    imageUrl: "https://via.placeholder.com/200?text=MacBook+Air+M3",
    rating: 4.9
  },
  {
    id: 5,
    name: "XPS 13",
    category: "Laptops",
    brand: "Dell",
    price: 999,
    description: "Premium Windows laptop with a virtually borderless display and sleek design.",
    features: ["13.4-inch FHD+", "Intel Core i7", "16GB RAM", "512GB SSD"],
    imageUrl: "https://via.placeholder.com/200?text=XPS+13",
    rating: 4.6
  },
  {
    id: 6,
    name: "Chromebook Plus",
    category: "Laptops",
    brand: "Acer",
    price: 399,
    description: "Affordable and fast Chromebook perfect for students and light web browsing.",
    features: ["14-inch FHD", "Intel Core i3", "8GB RAM", "Chrome OS"],
    imageUrl: "https://via.placeholder.com/200?text=Chromebook+Plus",
    rating: 4.3
  },
  {
    id: 7,
    name: "WH-1000XM5",
    category: "Headphones",
    brand: "Sony",
    price: 398,
    description: "Industry-leading noise canceling over-ear headphones with exceptional sound quality.",
    features: ["Active Noise Canceling", "30 hours battery", "Multipoint connection", "Touch controls"],
    imageUrl: "https://via.placeholder.com/200?text=Sony+XM5",
    rating: 4.8
  },
  {
    id: 8,
    name: "AirPods Pro 2",
    category: "Headphones",
    brand: "Apple",
    price: 249,
    description: "Premium true wireless earbuds with active noise cancellation and spatial audio.",
    features: ["Active Noise Canceling", "Transparency mode", "H2 chip", "USB-C charging case"],
    imageUrl: "https://via.placeholder.com/200?text=AirPods+Pro+2",
    rating: 4.7
  },
  {
    id: 9,
    name: "QuietComfort 45",
    category: "Headphones",
    brand: "Bose",
    price: 329,
    description: "Iconic quiet, comfort, and sound in a classic over-ear design.",
    features: ["Active Noise Canceling", "24 hours battery", "Lightweight", "High-fidelity audio"],
    imageUrl: "https://via.placeholder.com/200?text=Bose+QC45",
    rating: 4.6
  },
  {
    id: 10,
    name: "Galaxy Watch 6",
    category: "Smart Watches",
    brand: "Samsung",
    price: 299,
    description: "Comprehensive health and wellness tracking on your wrist with a vibrant display.",
    features: ["Sleep tracking", "ECG", "Fitness tracking", "Always-on display"],
    imageUrl: "https://via.placeholder.com/200?text=Galaxy+Watch+6",
    rating: 4.5
  },
  {
    id: 11,
    name: "Apple Watch Series 9",
    category: "Smart Watches",
    brand: "Apple",
    price: 399,
    description: "The ultimate device for a healthy life with advanced sensors and a bright display.",
    features: ["Double tap gesture", "Blood oxygen app", "Crash Detection", "Water resistant"],
    imageUrl: "https://via.placeholder.com/200?text=Apple+Watch+9",
    rating: 4.8
  },
  {
    id: 12,
    name: "iPad Air",
    category: "Tablets",
    brand: "Apple",
    price: 599,
    description: "Versatile and powerful tablet with the M1 chip and support for Apple Pencil.",
    features: ["10.9-inch Liquid Retina", "M1 chip", "12MP front camera", "Touch ID"],
    imageUrl: "https://via.placeholder.com/200?text=iPad+Air",
    rating: 4.8
  },
  {
    id: 13,
    name: "Galaxy Tab S9",
    category: "Tablets",
    brand: "Samsung",
    price: 799,
    description: "Premium Android tablet with a stunning AMOLED display and included S Pen.",
    features: ["11-inch Dynamic AMOLED 2X", "Snapdragon 8 Gen 2", "IP68 water resistant", "S Pen included"],
    imageUrl: "https://via.placeholder.com/200?text=Galaxy+Tab+S9",
    rating: 4.7
  },
  {
    id: 14,
    name: "Kindle Paperwhite",
    category: "Tablets",
    brand: "Amazon",
    price: 139,
    description: "The best e-reader for book lovers with a glare-free display and warm light.",
    features: ["6.8-inch display", "Adjustable warm light", "Waterproof", "Weeks of battery life"],
    imageUrl: "https://via.placeholder.com/200?text=Kindle+Paperwhite",
    rating: 4.6
  }
];

module.exports = products;
