// src/components/ProductOptions/ColorSelector.jsx
import React from 'react';
import { Check } from 'lucide-react';

const ColorSelector = ({ colors, selectedColor, onColorSelect }) => {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-900">Select Color</h3>
      <div className="flex flex-wrap gap-3">
        {colors.map((color) => (
          <button
            key={color.id}
            onClick={() => onColorSelect(color)}
            disabled={!color.inStock}
            className={`relative w-12 h-12 rounded-full border-2 transition-all duration-300 ${
              selectedColor?.id === color.id
                ? 'border-blue-600 scale-110'
                : 'border-gray-200 hover:border-gray-300'
            } ${!color.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
            style={{ backgroundColor: color.value }}
            title={color.name}
          >
            {selectedColor?.id === color.id && (
              <Check className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white" size={20} />
            )}
            {!color.inStock && (
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-400 opacity-50 rounded-full"></div>
            )}
          </button>
        ))}
      </div>
      {selectedColor && (
        <p className="text-gray-700 mt-2">
          Selected: <span className="font-semibold">{selectedColor.name}</span>
        </p>
      )}
    </div>
  );
};

export default ColorSelector;