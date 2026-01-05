// src/components/Shared/SearchBar.jsx
import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Search,
  X,
  Clock,
  TrendingUp,
  ShoppingBag,
  Loader2,
} from "lucide-react";
import { useSearch } from "../../context/SearchContext";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    showResults,
    setShowResults,
    searchProducts,
    clearSearch,
  } = useSearch();

  const navigate = useNavigate();
  const [localQuery, setLocalQuery] = useState(searchQuery || "");
  const [recentSearches, setRecentSearches] = useState([
    "shoes",
    "headphones",
    "nike",
  ]);
  const [popularSearches, setPopularSearches] = useState([
    "running shoes",
    "wireless headphones",
    "training shoes",
    "sports wear",
  ]);
  const searchRef = useRef(null);
  const timeoutRef = useRef(null);

  // Handle click outside to close results
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setShowResults]);

  // Debounced search
  useEffect(() => {
    // Clear previous timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // If query is empty, hide results and clear search
    if (!localQuery.trim()) {
      setShowResults(false);
      setSearchQuery("");
      return;
    }

    // Set new timeout for search
    timeoutRef.current = setTimeout(() => {
      searchProducts(localQuery);
      setSearchQuery(localQuery);
      setShowResults(true);
    }, 300);

    // Cleanup function
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [localQuery, searchProducts, setShowResults, setSearchQuery]);

  const handleInputChange = useCallback(
    (e) => {
      const value = e.target.value;
      setLocalQuery(value);

      if (value.trim()) {
        setShowResults(true);
      }
    },
    [setShowResults]
  );

  const handleSearchSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (localQuery.trim()) {
        navigate(`/search?q=${encodeURIComponent(localQuery)}`);
        setShowResults(false);
        addToRecentSearches(localQuery);
      }
    },
    [localQuery, navigate, setShowResults]
  );

  const handleProductClick = useCallback(
    (product) => {
      navigate(`/product/${product.id}`);
      setLocalQuery("");
      setSearchQuery("");
      setShowResults(false);
      addToRecentSearches(product.name);
    },
    [navigate, setSearchQuery, setShowResults]
  );

  const handlePopularSearch = useCallback(
    (term) => {
      setLocalQuery(term);
      setSearchQuery(term);
      navigate(`/search?q=${encodeURIComponent(term)}`);
      setShowResults(false);
      addToRecentSearches(term);
    },
    [navigate, setSearchQuery, setShowResults]
  );

  const handleRecentSearch = useCallback(
    (term) => {
      setLocalQuery(term);
      setSearchQuery(term);
      searchProducts(term);
      addToRecentSearches(term);
    },
    [searchProducts, setSearchQuery]
  );

  const addToRecentSearches = useCallback((term) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter(
        (item) => item.toLowerCase() !== term.toLowerCase()
      );
      return [term, ...filtered.slice(0, 4)];
    });
  }, []);

  const removeRecentSearch = useCallback((term, e) => {
    e.stopPropagation();
    setRecentSearches((prev) => prev.filter((item) => item !== term));
  }, []);

  const clearAllRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const clearInput = useCallback(() => {
    setLocalQuery("");
    setSearchQuery("");
    setShowResults(false);
    clearSearch();
  }, [clearSearch, setSearchQuery, setShowResults]);

  return (
    <div ref={searchRef} className="relative flex-grow max-w-md mx-4">
      <form onSubmit={handleSearchSubmit} className="relative">
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 hover:bg-gray-200 transition-colors focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500">
          <Search className="text-gray-500 flex-shrink-0" size={20} />
          <input
            type="text"
            value={localQuery}
            onChange={handleInputChange}
            onFocus={() => localQuery.trim() && setShowResults(true)}
            placeholder="Search for products, brands, categories..."
            className="bg-transparent outline-none px-3 w-full text-gray-800 placeholder-gray-500"
            aria-label="Search products"
          />
          {localQuery && (
            <button
              type="button"
              onClick={clearInput}
              className="p-1 hover:bg-gray-300 rounded-full transition"
              aria-label="Clear search"
            >
              <X size={18} className="text-gray-500" />
            </button>
          )}
        </div>
      </form>

      {/* Search Results Dropdown */}
      {showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50 animate-fadeIn">
          <div className="max-h-[500px] overflow-y-auto">
            {/* Search Status */}
            {isSearching ? (
              <div className="p-6 text-center">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-3" />
                <p className="text-gray-600">Searching products...</p>
              </div>
            ) : localQuery.trim() ? (
              <>
                {/* Search Results Header */}
                <div className="px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">
                      {searchResults && searchResults.length > 0
                        ? `Found ${searchResults.length} product${
                            searchResults.length > 1 ? "s" : ""
                          }`
                        : "No products found"}
                    </h3>
                    <span className="text-sm text-gray-500">
                      Press Enter to see all results
                    </span>
                  </div>
                </div>

                {/* Search Results List */}
                {searchResults && searchResults.length > 0 ? (
                  <div className="py-2">
                    {searchResults.slice(0, 5).map((product) => (
                      <button
                        key={product.id}
                        onClick={() => handleProductClick(product)}
                        className="w-full text-left px-6 py-4 flex items-center hover:bg-gray-50 transition-colors group"
                      >
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          {product.images && product.images[0] ? (
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-full h-full object-cover rounded-lg"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.parentElement.innerHTML =
                                  '<ShoppingBag className="text-gray-400" size={20} />';
                              }}
                            />
                          ) : (
                            <ShoppingBag className="text-gray-400" size={20} />
                          )}
                        </div>
                        <div className="ml-4 flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-medium text-gray-900 group-hover:text-blue-600">
                                {product.name}
                              </h4>
                              <p className="text-sm text-gray-500">
                                {product.brand} • {product.category}
                              </p>
                            </div>
                            <div className="text-right">
                              <span className="font-semibold text-gray-900">
                                $
                                {(
                                  product.price *
                                  (1 - (product.discount || 0) / 100)
                                ).toFixed(2)}
                              </span>
                              {product.discount > 0 && (
                                <span className="block text-xs text-red-600 line-through">
                                  ${product.price.toFixed(2)}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center mt-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < Math.floor(product.rating || 0)
                                      ? "text-yellow-400 fill-yellow-400"
                                      : "text-gray-300"
                                  }`}
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-sm text-gray-500 ml-2">
                              ({product.reviewsCount || 0})
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}

                    {searchResults.length > 5 && (
                      <button
                        onClick={handleSearchSubmit}
                        className="w-full px-6 py-4 text-center border-t border-gray-100 text-blue-600 font-medium hover:bg-blue-50 transition-colors"
                      >
                        View all {searchResults.length} results →
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="p-6 text-center">
                    <p className="text-gray-600 mb-4">
                      No products found for "{localQuery}"
                    </p>
                    <p className="text-sm text-gray-500">
                      Try different keywords or check spelling
                    </p>
                  </div>
                )}

                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div className="border-t border-gray-100">
                    <div className="px-6 py-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <Clock className="text-gray-400 mr-2" size={18} />
                          <h4 className="font-medium text-gray-900">
                            Recent Searches
                          </h4>
                        </div>
                        <button
                          onClick={clearAllRecentSearches}
                          className="text-sm text-gray-500 hover:text-gray-700"
                        >
                          Clear all
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((term, index) => (
                          <div key={index} className="relative group">
                            <button
                              onClick={() => handleRecentSearch(term)}
                              className="px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-gray-200 transition-colors pr-8"
                            >
                              {term}
                            </button>
                            <button
                              onClick={(e) => removeRecentSearch(term, e)}
                              className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 hover:bg-gray-300 rounded-full"
                            >
                              <X size={12} className="text-gray-500" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* Empty Search - Show Suggestions */
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex items-center mb-3">
                    <TrendingUp className="text-gray-400 mr-2" size={18} />
                    <h4 className="font-medium text-gray-900">
                      Popular Searches
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((term, index) => (
                      <button
                        key={index}
                        onClick={() => handlePopularSearch(term)}
                        className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm hover:bg-blue-100 transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                {recentSearches.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <Clock className="text-gray-400 mr-2" size={18} />
                        <h4 className="font-medium text-gray-900">
                          Recent Searches
                        </h4>
                      </div>
                      <button
                        onClick={clearAllRecentSearches}
                        className="text-sm text-gray-500 hover:text-gray-700"
                      >
                        Clear all
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((term, index) => (
                        <div key={index} className="relative group">
                          <button
                            onClick={() => handleRecentSearch(term)}
                            className="px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-gray-200 transition-colors pr-8"
                          >
                            {term}
                          </button>
                          <button
                            onClick={(e) => removeRecentSearch(term, e)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 hover:bg-gray-300 rounded-full"
                          >
                            <X size={12} className="text-gray-500" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-sm text-gray-500 mb-2">Search tips:</p>
                  <ul className="text-sm text-gray-500 space-y-1">
                    <li className="flex items-center">
                      <div className="w-1 h-1 bg-gray-400 rounded-full mr-2"></div>
                      Try product names like "running shoes" or "headphones"
                    </li>
                    <li className="flex items-center">
                      <div className="w-1 h-1 bg-gray-400 rounded-full mr-2"></div>
                      Use brand names like "Nike" or "Sony"
                    </li>
                    <li className="flex items-center">
                      <div className="w-1 h-1 bg-gray-400 rounded-full mr-2"></div>
                      Browse by categories like "footwear" or "electronics"
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
