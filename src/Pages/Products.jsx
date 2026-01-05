// src/pages/Products.jsx - ENHANCED WITH MORE PRODUCTS
import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Star,
  ShoppingBag,
  Heart,
  Filter,
  ChevronDown,
  Grid,
  List,
  Sliders,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const Products = () => {
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "list"
  const [showFilters, setShowFilters] = useState(false);

  const [sortBy, setSortBy] = useState("featured");
  const [visibleProducts, setVisibleProducts] = useState(12); // For load more functionality
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  // Update your useState initialization:
  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromUrl || "All"
  );

  // Add this useEffect to handle URL changes:
  useEffect(() => {
    if (categoryFromUrl) {
      setSelectedCategory(
        categoryFromUrl.charAt(0).toUpperCase() + categoryFromUrl.slice(1)
      );
    }
  }, [categoryFromUrl]);
  const products = [
    {
      id: 1,
      name: "Premium Running Shoes",
      price: 129.99,
      originalPrice: 159.99,
      category: "Footwear",
      brand: "Nike",
      rating: 4.5,
      reviews: 128,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Running", "Sports", "New"],
      colors: ["#000000", "#DC2626", "#2563EB"],
      discount: 20,
    },
    {
      id: 2,
      name: "Wireless Headphones Pro",
      price: 89.99,
      originalPrice: 119.99,
      category: "Electronics",
      brand: "Sony",
      rating: 4.7,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Noise Cancelling", "Wireless"],
      colors: ["#000000", "#6B7280"],
      discount: 25,
    },
    {
      id: 3,
      name: "Sports Jacket",
      price: 79.99,
      originalPrice: 99.99,
      category: "Clothing",
      brand: "Adidas",
      rating: 4.3,
      reviews: 56,
      image:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Waterproof", "Windproof"],
      colors: ["#000000", "#1E40AF"],
      discount: 20,
    },
    {
      id: 4,
      name: "Smart Watch Series 5",
      price: 199.99,
      originalPrice: 249.99,
      category: "Electronics",
      brand: "Apple",
      rating: 4.8,
      reviews: 256,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Smart", "Fitness"],
      colors: ["#1F2937", "#F3F4F6", "#DC2626"],
      discount: 20,
    },
    {
      id: 5,
      name: "Travel Backpack",
      price: 49.99,
      originalPrice: 69.99,
      category: "Accessories",
      brand: "Samsonite",
      rating: 4.4,
      reviews: 78,
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Waterproof", "Laptop"],
      colors: ["#1F2937", "#78350F"],
      discount: 30,
    },
    {
      id: 6,
      name: "Premium Yoga Mat",
      price: 29.99,
      originalPrice: 39.99,
      category: "Sports",
      brand: "Lululemon",
      rating: 4.6,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Eco-friendly", "Non-slip"],
      colors: ["#065F46", "#1E40AF"],
      discount: 25,
    },
    {
      id: 7,
      name: "Gaming Laptop",
      price: 1299.99,
      originalPrice: 1499.99,
      category: "Electronics",
      brand: "ASUS",
      rating: 4.7,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Gaming", "RTX 4060"],
      colors: ["#000000", "#374151"],
      discount: 15,
    },
    {
      id: 8,
      name: "Blender Pro",
      price: 79.99,
      originalPrice: 99.99,
      category: "Home",
      brand: "Ninja",
      rating: 4.5,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Kitchen", "Blender"],
      colors: ["#000000", "#DC2626"],
      discount: 20,
    },
    {
      id: 9,
      name: "Desk Chair",
      price: 199.99,
      originalPrice: 249.99,
      category: "Furniture",
      brand: "Herman Miller",
      rating: 4.8,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Ergonomic", "Office"],
      colors: ["#1E40AF", "#000000", "#374151"],
      discount: 20,
    },
    // NEW PRODUCTS ADDED BELOW
    {
      id: 10,
      name: "Wireless Earbuds",
      price: 79.99,
      originalPrice: 99.99,
      category: "Electronics",
      brand: "Samsung",
      rating: 4.4,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1590658165737-15a047b8b5e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Wireless", "Bluetooth", "New"],
      colors: ["#000000", "#6B7280", "#DC2626"],
      discount: 20,
    },
    {
      id: 11,
      name: "Fitness Tracker",
      price: 59.99,
      originalPrice: 79.99,
      category: "Electronics",
      brand: "Fitbit",
      rating: 4.3,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Fitness", "Health", "Tracking"],
      colors: ["#1F2937", "#DC2626", "#065F46"],
      discount: 25,
    },
    {
      id: 12,
      name: "Leather Wallet",
      price: 39.99,
      originalPrice: 49.99,
      category: "Accessories",
      brand: "Fossil",
      rating: 4.6,
      reviews: 203,
      image:
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Leather", "Minimalist", "Men"],
      colors: ["#78350F", "#000000"],
      discount: 20,
    },
    {
      id: 13,
      name: "Coffee Maker",
      price: 89.99,
      originalPrice: 119.99,
      category: "Home",
      brand: "Keurig",
      rating: 4.5,
      reviews: 312,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Kitchen", "Coffee", "Automatic"],
      colors: ["#000000", "#374151"],
      discount: 25,
    },
    {
      id: 14,
      name: "Dumbbell Set",
      price: 149.99,
      originalPrice: 199.99,
      category: "Sports",
      brand: "Bowflex",
      rating: 4.7,
      reviews: 87,
      image:
        "https://images.unsplash.com/photo-1534367507877-0edd93bd013b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Fitness", "Weights", "Home Gym"],
      colors: ["#374151", "#DC2626"],
      discount: 25,
    },
    {
      id: 15,
      name: "Sunglasses",
      price: 69.99,
      originalPrice: 89.99,
      category: "Accessories",
      brand: "Ray-Ban",
      rating: 4.8,
      reviews: 456,
      image:
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["UV Protection", "Fashion", "Classic"],
      colors: ["#1F2937", "#78350F"],
      discount: 22,
    },
    {
      id: 16,
      name: "Gaming Mouse",
      price: 49.99,
      originalPrice: 69.99,
      category: "Electronics",
      brand: "Logitech",
      rating: 4.6,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Gaming", "RGB", "Wireless"],
      colors: ["#000000", "#1E40AF"],
      discount: 28,
    },
    {
      id: 17,
      name: "Running Shorts",
      price: 34.99,
      originalPrice: 44.99,
      category: "Clothing",
      brand: "Under Armour",
      rating: 4.4,
      reviews: 134,
      image:
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Running", "Lightweight", "Breathable"],
      colors: ["#000000", "#1E40AF", "#065F46"],
      discount: 22,
    },
    {
      id: 18,
      name: "External SSD 1TB",
      price: 129.99,
      originalPrice: 159.99,
      category: "Electronics",
      brand: "Samsung",
      rating: 4.9,
      reviews: 278,
      image:
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Storage", "Fast", "Portable"],
      colors: ["#000000", "#6B7280"],
      discount: 19,
    },
    {
      id: 19,
      name: "Office Desk",
      price: 299.99,
      originalPrice: 399.99,
      category: "Furniture",
      brand: "IKEA",
      rating: 4.5,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Office", "Modern", "Adjustable"],
      colors: ["#78350F", "#1F2937"],
      discount: 25,
    },
    {
      id: 20,
      name: "Water Bottle",
      price: 24.99,
      originalPrice: 34.99,
      category: "Accessories",
      brand: "Hydro Flask",
      rating: 4.7,
      reviews: 423,
      image:
        "https://images.unsplash.com/photo-1523362628745-0c100150b504?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Insulated", "Eco-friendly", "Sport"],
      colors: ["#1E40AF", "#065F46", "#DC2626"],
      discount: 28,
    },
    {
      id: 21,
      name: "Mechanical Keyboard",
      price: 89.99,
      originalPrice: 119.99,
      category: "Electronics",
      brand: "Corsair",
      rating: 4.8,
      reviews: 312,
      image:
        "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Gaming", "RGB", "Mechanical"],
      colors: ["#000000", "#1F2937"],
      discount: 25,
    },
    {
      id: 22,
      name: "Yoga Blocks (Set of 2)",
      price: 19.99,
      originalPrice: 29.99,
      category: "Sports",
      brand: "Gaiam",
      rating: 4.5,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Yoga", "Fitness", "Eco-friendly"],
      colors: ["#065F46", "#78350F"],
      discount: 33,
    },
    {
      id: 23,
      name: "Laptop Stand",
      price: 39.99,
      originalPrice: 49.99,
      category: "Accessories",
      brand: "Rain Design",
      rating: 4.6,
      reviews: 187,
      image:
        "https://images.unsplash.com/photo-1586950012036-b957f2c7cbf3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Ergonomic", "Aluminum", "Adjustable"],
      colors: ["#6B7280", "#1F2937"],
      discount: 20,
    },
    {
      id: 24,
      name: "Air Purifier",
      price: 149.99,
      originalPrice: 199.99,
      category: "Home",
      brand: "Dyson",
      rating: 4.7,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Home", "Clean Air", "HEPA"],
      colors: ["#FFFFFF", "#6B7280"],
      discount: 25,
    },
    {
      id: 25,
      name: "Hoodie",
      price: 44.99,
      originalPrice: 59.99,
      category: "Clothing",
      brand: "Champion",
      rating: 4.5,
      reviews: 278,
      image:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Casual", "Comfort", "Winter"],
      colors: ["#000000", "#1E40AF", "#DC2626"],
      discount: 25,
    },
    {
      id: 26,
      name: "Portable Speaker",
      price: 79.99,
      originalPrice: 99.99,
      category: "Electronics",
      brand: "JBL",
      rating: 4.6,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Bluetooth", "Waterproof", "Portable"],
      colors: ["#000000", "#DC2626", "#1E40AF"],
      discount: 20,
    },
    {
      id: 27,
      name: "Resistance Bands Set",
      price: 29.99,
      originalPrice: 39.99,
      category: "Sports",
      brand: "TheraBand",
      rating: 4.4,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1598974357801-cbca100e5d10?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Fitness", "Home Workout", "Set"],
      colors: ["#DC2626", "#065F46", "#1E40AF"],
      discount: 25,
    },
  ];

  // Filter products based on selected category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "newest":
        return b.id - a.id;
      default:
        return 0;
    }
  });

  // Get categories for filter
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  // Load more products function
  const loadMoreProducts = () => {
    setVisibleProducts((prev) => Math.min(prev + 9, products.length));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            All Products
          </h1>
          <p className="text-lg text-gray-600">
            Browse our premium collection of {products.length} products
          </p>
        </div>

        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden w-full mb-6 flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-200"
        >
          <div className="flex items-center">
            <Sliders size={20} className="mr-2 text-gray-600" />
            <span className="font-medium text-gray-700">Filters & Sort</span>
          </div>
          <ChevronDown
            size={20}
            className={`transform transition-transform ${
              showFilters ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Filter and Sort Section */}
        <div className={`${showFilters ? "block" : "hidden"} md:block mb-8`}>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              {/* Categories Filter */}
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                  <Filter size={18} className="mr-2" />
                  Categories
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        selectedCategory === category
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Options */}
              <div className="md:w-64">
                <h3 className="font-medium text-gray-900 mb-3">Sort By</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center space-x-2">
                <span className="text-gray-700 font-medium hidden md:block">
                  View:
                </span>
                <div className="flex bg-gray-100 p-1 rounded-lg">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded ${
                      viewMode === "grid"
                        ? "bg-white shadow"
                        : "hover:bg-gray-200"
                    }`}
                  >
                    <Grid
                      size={20}
                      className={
                        viewMode === "grid" ? "text-blue-600" : "text-gray-600"
                      }
                    />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded ${
                      viewMode === "list"
                        ? "bg-white shadow"
                        : "hover:bg-gray-200"
                    }`}
                  >
                    <List
                      size={20}
                      className={
                        viewMode === "list" ? "text-blue-600" : "text-gray-600"
                      }
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Showing {Math.min(visibleProducts, filteredProducts.length)}{" "}
                  of {filteredProducts.length} products
                  {selectedCategory !== "All" && ` in ${selectedCategory}`}
                </span>
                {selectedCategory !== "All" && (
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    Clear filter
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid/List */}
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : "space-y-6"
          }
        >
          {sortedProducts.slice(0, visibleProducts).map((product) => (
            <div
              key={product.id}
              className={
                viewMode === "grid"
                  ? "group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
                  : "group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex"
              }
            >
              {/* Product Image Section */}
              <div
                className={
                  viewMode === "grid"
                    ? "relative overflow-hidden"
                    : "relative w-1/3 sm:w-1/4 lg:w-1/5 overflow-hidden"
                }
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop";
                    }}
                  />
                </div>

                {/* Discount Badge */}
                {product.discount > 0 && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-2.5 py-1 rounded-full text-xs font-bold">
                    -{product.discount}%
                  </div>
                )}

                {/* New Badge */}
                {product.tags?.includes("New") && (
                  <div className="absolute top-3 right-3 bg-green-500 text-white px-2.5 py-1 rounded-full text-xs font-bold">
                    NEW
                  </div>
                )}

                {/* Wishlist Button */}
                <button className="absolute top-3 right-10 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white shadow-md">
                  <Heart size={18} className="text-gray-700" />
                </button>
              </div>

              {/* Product Info */}
              <div className={viewMode === "grid" ? "p-5" : "flex-1 p-6"}>
                {/* Category and Brand */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500 uppercase tracking-wide">
                    {product.category}
                  </span>
                  <span className="text-sm font-medium text-blue-600">
                    {product.brand}
                  </span>
                </div>

                {/* Product Name */}
                <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition line-clamp-2">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={`${
                          i < Math.floor(product.rating)
                            ? "text-yellow-400 fill-yellow-400"
                            : i < product.rating
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 ml-2">
                    ({product.reviews})
                  </span>
                </div>

                {/* Color Options */}
                {viewMode === "grid" && (
                  <div className="flex items-center mb-3">
                    <span className="text-xs text-gray-600 mr-2">Colors:</span>
                    <div className="flex space-x-1">
                      {product.colors?.slice(0, 3).map((color, idx) => (
                        <div
                          key={idx}
                          className="w-4 h-4 rounded-full border border-gray-300"
                          style={{ backgroundColor: color }}
                          title={`Color ${idx + 1}`}
                        />
                      ))}
                      {product.colors?.length > 3 && (
                        <span className="text-xs text-gray-500">
                          +{product.colors.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {product.tags?.slice(0, 2).map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Price and Action Button */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold text-gray-900">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="block text-sm text-gray-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <NavLink
                    to={`/product/${product.id}`}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-sm"
                  >
                    <ShoppingBag size={16} />
                    <span className="hidden sm:inline">View</span>
                  </NavLink>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {visibleProducts < sortedProducts.length && (
          <div className="text-center mt-12">
            <button
              onClick={loadMoreProducts}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition hover:shadow-lg cursor-pointer"
            >
              Load More Products ({sortedProducts.length - visibleProducts}{" "}
              remaining)
            </button>
          </div>
        )}

        {/* Categories Section */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                name: "Electronics",
                count: products.filter((p) => p.category === "Electronics")
                  .length,
                color: "bg-blue-100",
                text: "text-blue-700",
                icon: "📱",
              },
              {
                name: "Footwear",
                count: products.filter((p) => p.category === "Footwear").length,
                color: "bg-green-100",
                text: "text-green-700",
                icon: "👟",
              },
              {
                name: "Clothing",
                count: products.filter((p) => p.category === "Clothing").length,
                color: "bg-purple-100",
                text: "text-purple-700",
                icon: "👕",
              },
              {
                name: "Accessories",
                count: products.filter((p) => p.category === "Accessories")
                  .length,
                color: "bg-orange-100",
                text: "text-orange-700",
                icon: "🎒",
              },
              {
                name: "Sports",
                count: products.filter((p) => p.category === "Sports").length,
                color: "bg-red-100",
                text: "text-red-700",
                icon: "⚽",
              },
              {
                name: "Home",
                count: products.filter((p) => p.category === "Home").length,
                color: "bg-yellow-100",
                text: "text-yellow-700",
                icon: "🏠",
              },
              {
                name: "Furniture",
                count: products.filter((p) => p.category === "Furniture")
                  .length,
                color: "bg-indigo-100",
                text: "text-indigo-700",
                icon: "🪑",
              },
            ].map((category) => (
              <NavLink
                key={category.name}
                to={`/categories?filter=${category.name.toLowerCase()}`}
                className={`${category.color} ${category.text} p-6 rounded-xl hover:opacity-90 transition group`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg">{category.name}</h3>
                  <span className="text-2xl opacity-70">{category.icon}</span>
                </div>
                <p className="text-sm opacity-80">{category.count} products</p>
                <div className="mt-2 text-xs opacity-60 group-hover:opacity-100 transition">
                  View all →
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
