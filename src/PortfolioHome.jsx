// src/App.jsx - PORTFOLIO VERSION
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PortfolioHome from "./PortfolioHome";
import { ProductPage } from "./components/ProductPage";
import "./index.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route
          path="/product"
          element={
            <div className="min-h-screen bg-gray-50">
              <ProductPage />
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
