// src/App.jsx - VERIFY THIS
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { SearchProvider } from "./context/SearchContext";
import Header from "./components/Shared/Header";
import Footer from "./components/Shared/Footer";
import Home from "./Pages/Home";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import About from "./Pages/About";
import SearchResults from "./pages/SearchResults";
import ProductPage from "./components/ProductPage";
import "./index.css";

function App() {
  return (
    <SearchProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/about" element={<About />} />
              <Route path="/search" element={<SearchResults />} />
              {/* THIS IS THE CRITICAL ROUTE - MAKE SURE IT EXISTS */}
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/product" element={<ProductPage />} />{" "}
              {/* Fallback route */}
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </SearchProvider>
  );
}

export default App;
