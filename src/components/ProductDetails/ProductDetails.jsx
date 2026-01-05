// src/components/ProductDetails/ProductDetails.jsx
import React from "react";
import { Star, Truck, Shield, RefreshCw } from "lucide-react";

const ProductDetails = ({ product }) => {
  const calculateDiscountPrice = () => {
    return (product.price * (1 - product.discount / 100)).toFixed(2);
  };

  return (
    <div className="space-y-6">
      {/* Brand and Category */}
      <div className="space-y-2">
        <p className="text-gray-500 text-sm uppercase tracking-wide">
          {product.brand} • {product.category}
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          {product.name}
        </h1>
      </div>

      {/* Rating */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={20}
              className={`${
                i < Math.floor(product.rating)
                  ? "text-yellow-400 fill-yellow-400"
                  : i < product.rating
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-300"
              }`}
            />
          ))}
          <span className="ml-2 text-gray-700 font-medium">
            {product.rating.toFixed(1)}
          </span>
        </div>
        <span className="text-gray-500">({product.reviewsCount} reviews)</span>
        {product.inStock ? (
          <span className="text-green-600 font-medium flex items-center">
            <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
            In Stock
          </span>
        ) : (
          <span className="text-red-600 font-medium">Out of Stock</span>
        )}
      </div>

      {/* Price */}
      <div className="space-y-2">
        <div className="flex items-center space-x-4">
          <span className="text-3xl font-bold text-gray-900">
            ${calculateDiscountPrice()}
          </span>
          {product.discount > 0 && (
            <>
              <span className="text-xl text-gray-500 line-through">
                ${product.price.toFixed(2)}
              </span>
              <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full font-bold">
                -{product.discount}%
              </span>
            </>
          )}
        </div>
        <p className="text-sm text-gray-500">Price includes all taxes</p>
      </div>

      {/* Description */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-900">Description</h3>
        <p className="text-gray-600 leading-relaxed">{product.description}</p>
      </div>

      {/* Features */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-900">Key Features</h3>
        <ul className="space-y-2">
          {product.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
              <span className="text-gray-600">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 pt-4">
        {product.tags.map((tag, index) => (
          <span
            key={index}
            className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Benefits */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
        <div className="flex items-center space-x-3">
          <Truck className="text-blue-600" size={24} />
          <div>
            <p className="font-semibold">Free Shipping</p>
            <p className="text-sm text-gray-500">On orders over $50</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Shield className="text-blue-600" size={24} />
          <div>
            <p className="font-semibold">2-Year Warranty</p>
            <p className="text-sm text-gray-500">Quality guarantee</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <RefreshCw className="text-blue-600" size={24} />
          <div>
            <p className="font-semibold">30-Day Returns</p>
            <p className="text-sm text-gray-500">Easy returns</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">24/7</span>
          </div>
          <div>
            <p className="font-semibold">Support</p>
            <p className="text-sm text-gray-500">Online 24/7</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
