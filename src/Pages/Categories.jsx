// src/pages/Categories.jsx - UPDATED WITH FUNCTIONAL BUTTONS
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Filter, TrendingUp, Clock } from "lucide-react";

const Categories = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    {
      id: 1,
      name: "Footwear",
      count: 45,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=500&fit=crop",
      description: "Running shoes, sneakers, boots, and more",
      popularProducts: ["Running Shoes", "Casual Sneakers", "Hiking Boots"],
      color: "bg-blue-50",
      textColor: "text-blue-700",
      icon: "👟",
    },
    {
      id: 2,
      name: "Clothing",
      count: 120,
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=500&fit=crop",
      description: "T-shirts, jackets, pants, and activewear",
      popularProducts: ["Sports Jacket", "Hoodie", "Running Shorts"],
      color: "bg-purple-50",
      textColor: "text-purple-700",
      icon: "👕",
    },
    {
      id: 3,
      name: "Electronics",
      count: 89,
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=500&fit=crop",
      description: "Gadgets, headphones, smart devices",
      popularProducts: ["Headphones", "Smart Watch", "Laptop"],
      color: "bg-green-50",
      textColor: "text-green-700",
      icon: "📱",
    },
    {
      id: 4,
      name: "Accessories",
      count: 67,
      image:
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=500&fit=crop",
      description: "Watches, bags, sunglasses, and more",
      popularProducts: ["Backpack", "Sunglasses", "Wallet"],
      color: "bg-orange-50",
      textColor: "text-orange-700",
      icon: "🎒",
    },
    {
      id: 5,
      name: "Sports",
      count: 34,
      image:
        "https://images.unsplash.com/photo-1536922246289-88c42f957773?w=800&h=500&fit=crop",
      description: "Fitness equipment and sports gear",
      popularProducts: ["Yoga Mat", "Dumbbells", "Resistance Bands"],
      color: "bg-red-50",
      textColor: "text-red-700",
      icon: "⚽",
    },
    {
      id: 6,
      name: "Home",
      count: 56,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&h=500&fit=crop",
      description: "Home appliances and furniture",
      popularProducts: ["Blender", "Coffee Maker", "Air Purifier"],
      color: "bg-yellow-50",
      textColor: "text-yellow-700",
      icon: "🏠",
    },
    {
      id: 7,
      name: "Furniture",
      count: 28,
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=500&fit=crop",
      description: "Office and home furniture",
      popularProducts: ["Desk Chair", "Office Desk"],
      color: "bg-indigo-50",
      textColor: "text-indigo-700",
      icon: "🪑",
    },
    {
      id: 8,
      name: "Health & Beauty",
      count: 42,
      image:
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=500&fit=crop",
      description: "Personal care and wellness products",
      popularProducts: ["Skincare", "Supplements", "Fitness Tracker"],
      color: "bg-pink-50",
      textColor: "text-pink-700",
      icon: "💄",
    },
  ];

  // Featured categories for top section
  const featuredCategories = categories.slice(0, 4);

  // Recently viewed categories (simulated)
  const recentlyViewed = ["Electronics", "Footwear", "Home"];

  const handleShopNow = (categoryName) => {
    // Navigate to products page with category filter
    navigate(
      `/products?category=${encodeURIComponent(categoryName.toLowerCase())}`
    );
    setSelectedCategory(categoryName);
  };

  const handleViewAllProducts = () => {
    navigate("/products");
  };

  const handleQuickShop = (productName) => {
    // In a real app, this would search for the product
    navigate(`/search?q=${encodeURIComponent(productName)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Browse by Category
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Discover products organized by category. Find exactly what you're
            looking for with our intuitive organization.
          </p>

          {/* Category Stats */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                {categories.length}
              </div>
              <div className="text-sm text-gray-600">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {categories.reduce((sum, cat) => sum + cat.count, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">8+</div>
              <div className="text-sm text-gray-600">Brands</div>
            </div>
          </div>
        </div>

        {/* Featured Categories */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <TrendingUp className="mr-2 text-blue-600" size={24} />
              Featured Categories
            </h2>
            <button
              onClick={handleViewAllProducts}
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              View All Products
              <ChevronRight size={18} className="ml-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCategories.map((category) => (
              <div
                key={category.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Category Icon */}
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-2xl">{category.icon}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {category.description}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 ${category.color} ${category.textColor} rounded-full text-sm font-bold`}
                    >
                      {category.count}
                    </span>
                  </div>

                  {/* Popular Products */}
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Popular:</p>
                    <div className="flex flex-wrap gap-2">
                      {category.popularProducts
                        .slice(0, 2)
                        .map((product, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleQuickShop(product)}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs hover:bg-gray-200 transition"
                          >
                            {product}
                          </button>
                        ))}
                    </div>
                  </div>

                  {/* Shop Now Button */}
                  <button
                    onClick={() => handleShopNow(category.name)}
                    className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center group/btn"
                  >
                    Shop Now
                    <ChevronRight
                      size={18}
                      className="ml-2 group-hover/btn:translate-x-1 transition-transform"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Categories Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            All Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((category) => (
              <div
                key={category.id}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div
                    className={`absolute top-3 right-3 ${category.color} ${category.textColor} px-3 py-1 rounded-full text-sm font-bold`}
                  >
                    {category.icon}
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {category.name}
                    </h3>
                    <span className="text-sm text-gray-500">
                      {category.count} items
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {category.description}
                  </p>

                  <button
                    onClick={() => handleShopNow(category.name)}
                    className="w-full py-2.5 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition flex items-center justify-center"
                  >
                    Browse Category
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Viewed & Quick Access */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Recently Viewed Categories */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center mb-6">
              <Clock className="mr-2 text-gray-600" size={20} />
              <h3 className="text-xl font-bold text-gray-900">
                Recently Viewed
              </h3>
            </div>
            <div className="space-y-3">
              {recentlyViewed.map((categoryName, idx) => {
                const category = categories.find(
                  (c) => c.name === categoryName
                );
                return category ? (
                  <button
                    key={idx}
                    onClick={() => handleShopNow(category.name)}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition"
                  >
                    <div className="flex items-center">
                      <div
                        className={`w-10 h-10 ${category.color} ${category.textColor} rounded-lg flex items-center justify-center mr-3`}
                      >
                        <span className="text-lg">{category.icon}</span>
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-900">
                          {category.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {category.count} products
                        </div>
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-gray-400" />
                  </button>
                ) : null;
              })}
            </div>
          </div>

          {/* Quick Filter Section */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white">
            <div className="flex items-center mb-6">
              <Filter className="mr-2 text-white/80" size={20} />
              <h3 className="text-xl font-bold">Quick Shop</h3>
            </div>
            <p className="text-blue-100 mb-6">
              Filter products by price range or special offers
            </p>
            <div className="space-y-4">
              <button
                onClick={() => navigate("/products?filter=under50")}
                className="w-full p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition text-left"
              >
                <div className="font-semibold">Under $50</div>
                <div className="text-sm text-blue-200 mt-1">
                  Budget-friendly picks
                </div>
              </button>
              <button
                onClick={() => navigate("/products?filter=discount")}
                className="w-full p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition text-left"
              >
                <div className="font-semibold">On Sale</div>
                <div className="text-sm text-blue-200 mt-1">Up to 50% off</div>
              </button>
              <button
                onClick={() => navigate("/products?filter=new")}
                className="w-full p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition text-left"
              >
                <div className="font-semibold">New Arrivals</div>
                <div className="text-sm text-blue-200 mt-1">
                  Latest products
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Use our advanced search to find exactly what you need, or contact
            our customer support for personalized assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/search")}
              className="px-8 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Advanced Search
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition"
            >
              Contact Support
            </button>
          </div>
        </div>

        {/* Selected Category Indicator */}
        {selectedCategory && (
          <div className="fixed bottom-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center animate-fadeIn">
            <Filter size={16} className="mr-2" />
            Filtering by: {selectedCategory}
            <button
              onClick={() => setSelectedCategory(null)}
              className="ml-3 text-white/80 hover:text-white"
            >
              ✕
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;
