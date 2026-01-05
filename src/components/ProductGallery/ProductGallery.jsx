// src/components/ProductGallery/ProductGallery.jsx
import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const ProductGallery = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });

  const handleNext = () => {
    setSelectedImage((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleImageHover = (e) => {
    if (!isZoomed) return;

    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPosition({ x, y });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Thumbnails - Vertical on desktop */}
      <div className="flex lg:flex-col order-2 lg:order-1 overflow-x-auto lg:overflow-x-visible">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`flex-shrink-0 w-20 h-20 lg:w-24 lg:h-24 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
              selectedImage === index
                ? "border-blue-500 scale-105"
                : "border-transparent hover:border-gray-300"
            }`}
          >
            <img
              src={img}
              alt={`Thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="relative order-1 lg:order-2 flex-1">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
          <div
            className="relative w-full h-full cursor-zoom-in"
            onMouseMove={handleImageHover}
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
          >
            <img
              src={images[selectedImage]}
              alt={`Product view ${selectedImage + 1}`}
              className="w-full h-full object-cover transition-transform duration-300"
              style={{
                transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                transform: isZoomed ? "scale(2)" : "scale(1)",
              }}
            />

            {isZoomed && (
              <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm rounded-full p-2">
                <ZoomIn className="text-gray-700" size={20} />
              </div>
            )}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition"
          >
            <ChevronLeft size={24} className="text-gray-700" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition"
          >
            <ChevronRight size={24} className="text-gray-700" />
          </button>
        </div>

        {/* Image Counter */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
          {selectedImage + 1} / {images.length}
        </div>
      </div>
    </div>
  );
};

export default ProductGallery;
