// src/components/ProductPage.jsx - DEBUGGED VERSION
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ProductGallery from "./ProductGallery/ProductGallery";
import ProductDetails from "./ProductDetails/ProductDetails";
import SizeSelector from "./ProductOptions/SizeSelector";
import ColorSelector from "./ProductOptions/ColorSelector";
import QuantitySelector from "./ProductOptions/QuantitySelector";
import AddToCartButton from "./ProductDetails/AddToCartButton";
import ReviewList from "./ProductReviews/ReviewList";
import RelatedProducts from "./RelatedProducts/RelatedProducts";
import { products, relatedProducts } from "../data/productData";

const ProductPage = () => {
  const { id } = useParams(); // Get product ID from URL
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [cartItems, setCartItems] = useState([]);
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Debug logging
  console.log("ProductPage rendered");
  console.log("URL id param:", id);
  console.log("Type of id:", typeof id);
  console.log("Products available:", products);

  useEffect(() => {
    console.log("useEffect triggered with id:", id);

    if (!id) {
      console.log("No ID provided, using default product");
      setProduct(products[0]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    // Convert id to number since URL params are strings
    const productId = parseInt(id);
    console.log("Looking for product with ID:", productId);

    // Find product by ID
    const foundProduct = products.find((p) => p.id === productId);
    console.log("Found product:", foundProduct);

    // Simulate API delay
    setTimeout(() => {
      setProduct(foundProduct || products[0]); // Fallback to first product if not found
      setIsLoading(false);
      console.log("Product set:", foundProduct || products[0]);
    }, 300);
  }, [id]);

  const handleAddToCart = (item) => {
    setCartItems([...cartItems, item]);
    console.log("Added to cart:", item);
  };

  if (isLoading) {
    console.log("Loading state...");
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    console.log("No product found!");
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Product not found
          </h1>
          <p className="text-gray-600 mb-6">
            The product you're looking for doesn't exist.
          </p>
          <a
            href="/products"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Back to Products
          </a>
        </div>
      </div>
    );
  }

  console.log("Rendering product:", product);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-8">
        <ol className="flex items-center space-x-2 flex-wrap">
          <li>
            <a href="/" className="hover:text-blue-600">
              Home
            </a>
          </li>
          <li className="text-gray-300">/</li>
          <li>
            <a href="/products" className="hover:text-blue-600">
              Products
            </a>
          </li>
          <li className="text-gray-300">/</li>
          <li className="text-gray-900 font-medium truncate">{product.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Left Column - Product Images */}
        <div>
          <ProductGallery images={product.images || [product.image]} />
        </div>

        {/* Right Column - Product Details */}
        <div>
          <ProductDetails product={product} />

          <div className="space-y-8 pt-8 border-t border-gray-200">
            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 ? (
              <SizeSelector
                sizes={product.sizes}
                selectedSize={selectedSize}
                onSizeSelect={setSelectedSize}
              />
            ) : null}

            {/* Color Selector */}
            {product.colors && product.colors.length > 0 && (
              <ColorSelector
                colors={product.colors.map((color, index) => {
                  if (typeof color === "string") {
                    return {
                      id: index + 1,
                      name: `Color ${index + 1}`,
                      value: color,
                      inStock: true,
                    };
                  }
                  return color;
                })}
                selectedColor={selectedColor}
                onColorSelect={setSelectedColor}
              />
            )}

            {/* Quantity Selector */}
            <QuantitySelector
              quantity={quantity}
              onQuantityChange={setQuantity}
              maxQuantity={product.inStock ? 10 : 0}
            />

            {/* Add to Cart Button */}
            <AddToCartButton
              product={product}
              selectedSize={selectedSize}
              selectedColor={selectedColor}
              quantity={quantity}
              onAddToCart={handleAddToCart}
            />
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="mb-16">
        <ReviewList />
      </div>

      {/* Related Products */}
      <div className="mb-16">
        <RelatedProducts products={relatedProducts} />
      </div>
    </div>
  );
};

export default ProductPage;
