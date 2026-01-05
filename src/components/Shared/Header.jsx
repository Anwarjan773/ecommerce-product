// src/components/Shared/Header.jsx
import React, { useState } from "react";
import { ShoppingCart, User, Menu, X, Search, ChevronDown } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import SearchBar from "./SearchBar";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navigationLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Categories", path: "/categories" },

    { name: "Contact", path: "/contact" },
  ];

  const userMenuItems = [
    { name: "My Profile", path: "/profile" },
    { name: "Orders", path: "/orders" },
    { name: "Wishlist", path: "/wishlist" },
    { name: "Settings", path: "/settings" },
    { name: "Logout", path: "/logout" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const getNavLinkClass = ({ isActive }) => {
    return `relative px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
    }`;
  };

  const getMobileNavLinkClass = ({ isActive }) => {
    return `block px-4 py-3 text-base font-medium rounded-lg transition-colors ${
      isActive ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"
    }`;
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        {/* Main Header */}
        <div className="flex items-center justify-between">
          {/* Logo and Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X size={24} className="text-gray-700" />
              ) : (
                <Menu size={24} className="text-gray-700" />
              )}
            </button>

            {/* Logo */}
            <NavLink to="/" className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">ShopNow</h1>
            </NavLink>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={getNavLinkClass}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Side Items */}
          <div className="flex items-center space-x-4">
            {/* Desktop Search Bar */}
            <div className="hidden md:block flex-grow max-w-md mx-4">
              <SearchBar />
            </div>

            {/* Demo Product Link */}
            <NavLink
              to="/products"
              className="hidden md:block px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition font-medium"
            >
              Demo Product
            </NavLink>

            {/* User Menu */}
            <div className="relative cursor-pointer">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="p-2 hover:bg-gray-100 rounded-full transition flex items-center cursor-pointer"
                aria-label="User menu"
              >
                <User size={24} className="text-gray-700" />
                <ChevronDown size={16} className="ml-1 text-gray-500" />
              </button>

              {/* User Dropdown Menu */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50 animate-fadeIn  ">
                  <div className="py-2">
                    <div className="px-4 py-3 border-b border-gray-100 cursor-pointer">
                      <p className="font-medium text-gray-900">Welcome back!</p>
                      <p className="text-sm text-gray-500">user@example.com</p>
                    </div>
                    {userMenuItems.map((item) => (
                      <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                          `block px-4 py-3 text-sm hover:bg-gray-50 transition-colors ${
                            isActive
                              ? "text-blue-600 bg-blue-50"
                              : "text-gray-700"
                          }`
                        }
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        {item.name}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Cart */}
            <button className="relative p-2 hover:bg-gray-100 rounded-full transition cursor-pointer">
              <ShoppingCart size={24} className="text-gray-700" />
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden mt-4">
          <SearchBar />
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white animate-slideDown">
          <div className="container mx-auto px-4 py-4">
            {/* Mobile Navigation Links */}
            <nav className="space-y-1">
              {navigationLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={getMobileNavLinkClass}
                  onClick={closeMobileMenu}
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Mobile User Menu */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="space-y-1">
                <NavLink
                  to="/products"
                  className="block px-4 py-3 bg-blue-50 text-blue-600 rounded-lg font-medium"
                  onClick={closeMobileMenu}
                >
                  Demo Product
                </NavLink>

                {userMenuItems.slice(0, 3).map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition"
                    onClick={closeMobileMenu}
                  >
                    {item.name}
                  </NavLink>
                ))}
              </div>
            </div>

            {/* Mobile Cart Info */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Shopping Cart
                  </p>
                  <p className="text-sm text-gray-500">3 items • $249.97</p>
                </div>
                <NavLink
                  to="/cart"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                  onClick={closeMobileMenu}
                >
                  View Cart
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
