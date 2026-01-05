// src/components/ProductOptions/QuantitySelector.jsx
import React from 'react';
import { Plus, Minus } from 'lucide-react';

const QuantitySelector = ({ quantity, onQuantityChange, maxQuantity = 10 }) => {
  const handleIncrement = () => {
    if (quantity < maxQuantity) {
      onQuantityChange(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      onQuantityChange(quantity - 1);
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-900">Quantity</h3>
      <div className="flex items-center space-x-4">
        <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={handleDecrement}
            disabled={quantity <= 1}
            className="p-3 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <Minus size={20} />
          </button>
          <input
            type="number"
            min="1"
            max={maxQuantity}
            value={quantity}
            onChange={(e) => {
              const value = Math.min(Math.max(1, parseInt(e.target.value) || 1), maxQuantity);
              onQuantityChange(value);
            }}
            className="w-16 text-center outline-none text-lg font-semibold"
          />
          <button
            onClick={handleIncrement}
            disabled={quantity >= maxQuantity}
            className="p-3 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <Plus size={20} />
          </button>
        </div>
        <span className="text-gray-500 text-sm">
          {maxQuantity - quantity} items left
        </span>
      </div>
    </div>
  );
};

export default QuantitySelector;