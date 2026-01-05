// src/components/ProductDetails/AddToCartButton.jsx
import React, { useState } from 'react';
import { ShoppingCart, Check, Heart } from 'lucide-react';

const AddToCartButton = ({ product, selectedSize, selectedColor, quantity, onAddToCart }) => {
  const [isAdded, setIsAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onAddToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      discount: product.discount,
      size: selectedSize,
      color: selectedColor,
      quantity: quantity,
      image: product.images[0]
    });
    
    setIsAdded(true);
    setIsLoading(false);
    
    // Reset added state after 3 seconds
    setTimeout(() => setIsAdded(false), 3000);
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    // In a real app, this would trigger an API call
  };

  return (
    <div className="space-y-4 pt-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleAddToCart}
          disabled={isLoading || !product.inStock}
          className={`flex-1 flex items-center justify-center space-x-3 py-4 px-6 rounded-lg font-semibold transition-all duration-300 ${
            isAdded
              ? 'bg-green-600 hover:bg-green-700 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          } ${!product.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
          ) : isAdded ? (
            <>
              <Check size={24} />
              <span>Added to Cart!</span>
            </>
          ) : (
            <>
              <ShoppingCart size={24} />
              <span>Add to Cart</span>
            </>
          )}
        </button>
        
        <button
          onClick={handleWishlist}
          className={`p-4 rounded-lg border-2 transition-all duration-300 ${
            isWishlisted
              ? 'border-red-500 bg-red-50 text-red-600'
              : 'border-gray-200 hover:border-gray-300 text-gray-700'
          }`}
        >
          <Heart
            size={24}
            className={isWishlisted ? 'fill-red-500' : ''}
          />
        </button>
      </div>

      <button className="w-full py-4 px-6 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition">
        Buy Now
      </button>

      {!selectedSize && (
        <p className="text-yellow-600 text-sm text-center animate-pulse">
          ⚠️ Please select a size before adding to cart
        </p>
      )}
    </div>
  );
};

export default AddToCartButton;