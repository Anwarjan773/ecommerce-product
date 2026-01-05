// src/components/ProductReviews/ReviewList.jsx
import React, { useState } from 'react';
import { Star, ThumbsUp, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';

// Mock reviews data
const reviews = [
  {
    id: 1,
    name: "Alex Johnson",
    rating: 5,
    date: "2024-01-15",
    comment: "Absolutely love these shoes! Perfect for my morning runs. The cushioning is amazing and they're so lightweight.",
    helpful: 24,
    verified: true
  },
  {
    id: 2,
    name: "Maria Garcia",
    rating: 4,
    date: "2024-01-10",
    comment: "Great shoes overall. Very comfortable and stylish. Only gave 4 stars because they run a bit small - consider sizing up.",
    helpful: 18,
    verified: true
  },
  {
    id: 3,
    name: "David Chen",
    rating: 5,
    date: "2024-01-05",
    comment: "Best purchase I've made this year. The breathability is outstanding and they look fantastic with casual outfits too.",
    helpful: 32,
    verified: false
  }
];

const ReviewItem = ({ review }) => {
  const [isHelpful, setIsHelpful] = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(review.helpful);

  const handleHelpful = () => {
    if (!isHelpful) {
      setHelpfulCount(helpfulCount + 1);
      setIsHelpful(true);
    }
  };

  return (
    <div className="border-b border-gray-200 py-6 last:border-0">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <h4 className="font-semibold text-gray-900">{review.name}</h4>
            {review.verified && (
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                Verified Purchase
              </span>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={`${
                    i < review.rating
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-gray-500 text-sm">{review.date}</span>
          </div>
        </div>
      </div>
      <p className="text-gray-600 mb-4">{review.comment}</p>
      <div className="flex items-center space-x-4">
        <button
          onClick={handleHelpful}
          className={`flex items-center space-x-1 text-sm ${
            isHelpful ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <ThumbsUp size={16} />
          <span>Helpful ({helpfulCount})</span>
        </button>
        <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700">
          <MessageCircle size={16} />
          <span>Reply</span>
        </button>
      </div>
    </div>
  );
};

const ReviewList = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedReviews = showAll ? reviews : reviews.slice(0, 2);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Write a Review
        </button>
      </div>

      {/* Rating Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="text-5xl font-bold text-gray-900">4.5</div>
            <div className="space-y-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-600">Based on 128 reviews</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div>
        {displayedReviews.map((review) => (
          <ReviewItem key={review.id} review={review} />
        ))}
      </div>

      {/* Show More/Less */}
      {reviews.length > 2 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="flex items-center justify-center w-full mt-6 text-blue-600 hover:text-blue-800 font-medium"
        >
          {showAll ? (
            <>
              <ChevronUp size={20} className="mr-2" />
              Show Less Reviews
            </>
          ) : (
            <>
              <ChevronDown size={20} className="mr-2" />
              Show All {reviews.length} Reviews
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default ReviewList;