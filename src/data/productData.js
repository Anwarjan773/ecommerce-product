// src/data/productData.js - UPDATED
export const products = [
  {
    id: 1,
    name: "Premium Running Shoes",
    brand: "Nike",
    category: "Footwear",
    subcategory: "Running",
    price: 129.99,
    discount: 20,
    description:
      "Experience ultimate comfort and performance with our premium running shoes. Designed with breathable mesh and advanced cushioning technology for all-day comfort.",
    features: [
      "Breathable mesh upper",
      "Advanced cushioning technology",
      "Non-slip rubber sole",
      "Lightweight design",
      "Available in multiple colors",
    ],
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
    colors: [
      { id: 1, name: "Black", value: "#000000", inStock: true },
      { id: 2, name: "White", value: "#FFFFFF", inStock: true },
      { id: 3, name: "Red", value: "#DC2626", inStock: true },
    ],
    sizes: [
      { id: 1, size: "US 7", inStock: true },
      { id: 2, size: "US 8", inStock: true },
      { id: 3, size: "US 9", inStock: true },
      { id: 4, size: "US 10", inStock: true },
      { id: 5, size: "US 11", inStock: true },
    ],
    rating: 4.5,
    reviewsCount: 128,
    inStock: true,
    sku: "NIKE-RS-2024",
    tags: ["Running", "Sports", "Casual", "Men's Shoes", "New"],
    searchKeywords: [
      "shoes",
      "running",
      "sneakers",
      "athletic",
      "sports",
      "nike",
      "footwear",
    ],
  },
  {
    id: 2,
    name: "Wireless Headphones Pro",
    brand: "Sony",
    category: "Electronics",
    subcategory: "Audio",
    price: 89.99,
    discount: 25,
    description:
      "Premium noise-cancelling wireless headphones with superior sound quality.",
    features: [
      "Active noise cancellation",
      "30-hour battery life",
      "Wireless Bluetooth 5.0",
      "Foldable design",
      "Voice assistant support",
    ],
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
    colors: [
      { id: 1, name: "Black", value: "#000000", inStock: true },
      { id: 2, name: "Silver", value: "#9CA3AF", inStock: true },
    ],
    rating: 4.7,
    reviewsCount: 89,
    inStock: true,
    tags: ["Electronics", "Audio", "Headphones", "Wireless"],
    searchKeywords: [
      "headphones",
      "wireless",
      "audio",
      "sony",
      "music",
      "noise cancelling",
    ],
  },
  // ... add all other products with complete data structure
];

export const product = products[0];
export const relatedProducts = products.slice(1, 4);
