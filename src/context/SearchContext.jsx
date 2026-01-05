// src/context/SearchContext.jsx
import React, { createContext, useState, useContext, useCallback } from 'react';
import { products } from '../data/productData';

const SearchContext = createContext();

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};

export const SearchProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const searchProducts = useCallback((query) => {
    if (!query || !query.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    setIsSearching(true);
    
    // Simulate API delay
    setTimeout(() => {
      const lowerQuery = query.toLowerCase().trim();
      
      const results = products.filter(product => {
        // Check various fields for matches
        const searchableFields = [
          product.name?.toLowerCase() || '',
          product.brand?.toLowerCase() || '',
          product.category?.toLowerCase() || '',
          product.description?.toLowerCase() || '',
          ...(product.tags || []).map(tag => tag.toLowerCase()),
          ...(product.searchKeywords || [])
        ];
        
        return searchableFields.some(field => 
          typeof field === 'string' && field.includes(lowerQuery)
        );
      });
      
      setSearchResults(results);
      setIsSearching(false);
      setShowResults(true);
    }, 300);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setSearchResults([]);
    setIsSearching(false);
    setShowResults(false);
  }, []);

  const value = {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    showResults,
    setShowResults,
    searchProducts,
    clearSearch
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};