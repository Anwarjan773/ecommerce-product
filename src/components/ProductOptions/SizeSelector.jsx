// src/components/ProductOptions/SizeSelector.jsx
import React from "react";

const SizeSelector = ({ sizes, selectedSize, onSizeSelect }) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Select Size</h3>
        <button className="text-blue-600 text-sm font-medium hover:underline">
          Size Guide
        </button>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
        {sizes.map((size) => (
          <button
            key={size.id}
            onClick={() => onSizeSelect(size.size)}
            disabled={!size.inStock}
            className={`py-3 px-4 rounded-lg border-2 font-medium transition-all duration-300 ${
              selectedSize === size.size
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-gray-200 hover:border-gray-300"
            } ${
              !size.inStock
                ? "opacity-50 cursor-not-allowed bg-gray-100 line-through"
                : "hover:shadow-md"
            }`}
          >
            {size.size}
            {!size.inStock && (
              <span className="block text-xs text-red-600 mt-1">
                Out of stock
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SizeSelector;
