// src/components/Shared/Footer.jsx
import React from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Send,
  Shield,
  Truck,
  CreditCard,
  ArrowRight,
  Globe,
  Heart,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Quick Links
  const shopLinks = [
    { name: "All Products", path: "/products" },
    { name: "New Arrivals", path: "/products?sort=new" },
    { name: "Best Sellers", path: "/products?sort=best" },
    { name: "Sale Items", path: "/products?filter=sale" },
    { name: "Featured Products", path: "/products?filter=featured" },
    { name: "Gift Cards", path: "/gift-cards" },
  ];

  const customerServiceLinks = [
    { name: "Contact Us", path: "/contact" },
    { name: "FAQ / Help Center", path: "/faq" },
    { name: "Shipping & Delivery", path: "/shipping" },
    { name: "Returns & Exchanges", path: "/returns" },
    { name: "Size Guide", path: "/size-guide" },
    { name: "Order Tracking", path: "/track-order" },
  ];

  const aboutLinks = [
    { name: "About Us", path: "/about" },
    { name: "Careers", path: "/careers" },
    { name: "Press & Media", path: "/press" },
    { name: "Sustainability", path: "/sustainability" },
    { name: "Blog", path: "/blog" },
    { name: "Affiliate Program", path: "/affiliate" },
  ];

  const policyLinks = [
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms of Service", path: "/terms" },
    { name: "Cookie Policy", path: "/cookies" },
    { name: "Accessibility", path: "/accessibility" },
    { name: "Sitemap", path: "/sitemap" },
  ];

  // Social Media Links
  const socialLinks = [
    { icon: Facebook, label: "Facebook", url: "https://facebook.com/shopnow" },
    { icon: Twitter, label: "Twitter", url: "https://twitter.com/shopnow" },
    {
      icon: Instagram,
      label: "Instagram",
      url: "https://instagram.com/shopnow",
    },
    { icon: Youtube, label: "YouTube", url: "https://youtube.com/shopnow" },
    {
      icon: Linkedin,
      label: "LinkedIn",
      url: "https://linkedin.com/company/shopnow",
    },
  ];

  // Newsletter Signup
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    alert("Thank you for subscribing to our newsletter!");
  };

  return (
    <footer className="bg-gray-900 text-white mt-16 to-black text-white mt-20">
      {/* Newsletter Section */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
              <p className="text-gray-400">
                Subscribe to our newsletter for the latest deals and trends
              </p>
            </div>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
            >
              <div className="relative flex-grow">
                <Mail
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <Send size={18} />
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <NavLink to="/" className="inline-block">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                  ShopNow
                </h2>
              </NavLink>
              <p className="text-gray-400 mt-4 mb-6 max-w-md">
                Your premier destination for quality products. We bring you the
                best from around the world with exceptional service and fast
                delivery.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-800 rounded-lg">
                  <Shield className="text-green-400" size={20} />
                </div>
                <div>
                  <p className="font-medium">Secure Shopping</p>
                  <p className="text-sm text-gray-400">100% Protected</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-800 rounded-lg">
                  <Truck className="text-blue-400" size={20} />
                </div>
                <div>
                  <p className="font-medium">Free Shipping</p>
                  <p className="text-sm text-gray-400">Over $50</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-800 rounded-lg">
                  <CreditCard className="text-purple-400" size={20} />
                </div>
                <div>
                  <p className="font-medium">Easy Returns</p>
                  <p className="text-sm text-gray-400">30 Days Policy</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-800 rounded-lg">
                  <Globe className="text-yellow-400" size={20} />
                </div>
                <div>
                  <p className="font-medium">Worldwide</p>
                  <p className="text-sm text-gray-400">Shipping</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all hover:scale-105"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 relative inline-block">
              Shop
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-blue-500 rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `flex items-center gap-2 text-gray-400 hover:text-white transition-colors group ${
                        isActive ? "text-white font-medium" : ""
                      }`
                    }
                  >
                    <ArrowRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-6 relative inline-block">
              Support
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-blue-500 rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {customerServiceLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `flex items-center gap-2 text-gray-400 hover:text-white transition-colors group ${
                        isActive ? "text-white font-medium" : ""
                      }`
                    }
                  >
                    <ArrowRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Policies */}
          <div>
            <h4 className="text-lg font-semibold mb-6 relative inline-block">
              Company
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-blue-500 rounded-full"></span>
            </h4>
            <div className="space-y-6">
              <ul className="space-y-3">
                {aboutLinks.map((link) => (
                  <li key={link.name}>
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `flex items-center gap-2 text-gray-400 hover:text-white transition-colors group ${
                          isActive ? "text-white font-medium" : ""
                        }`
                      }
                    >
                      <ArrowRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-gray-800">
                <h5 className="font-medium mb-3">Legal</h5>
                <ul className="space-y-2">
                  {policyLinks.map((link) => (
                    <li key={link.name}>
                      <NavLink
                        to={link.path}
                        className="text-sm text-gray-500 hover:text-gray-300 transition"
                      >
                        {link.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info & Payment Methods */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div>
              <h5 className="font-semibold mb-4">Contact Information</h5>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Phone
                    className="text-blue-400 mt-1 flex-shrink-0"
                    size={18}
                  />
                  <div>
                    <p className="font-medium">Phone Support</p>
                    <a
                      href="tel:+923411147773"
                      className="text-gray-400 hover:text-white transition"
                    >
                      +92 341 1147773
                    </a>
                    <p className="text-sm text-gray-500 mt-1">
                      Mon-Fri 9AM-6PM
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    className="text-blue-400 mt-1 flex-shrink-0"
                    size={18}
                  />
                  <div>
                    <p className="font-medium">Email</p>
                    <a
                      href="mailto:anwarjan@gmail.com"
                      className="text-gray-400 hover:text-white transition"
                    >
                      anwarjan@gmail.com
                    </a>
                    <p className="text-sm text-gray-500 mt-1">24/7 Support</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    className="text-blue-400 mt-1 flex-shrink-0"
                    size={18}
                  />
                  <div>
                    <p className="font-medium">Office Address</p>
                    <p className="text-gray-400">
                      123 Commerce Street
                      <br />
                      Blue Area, Islamabad
                      <br />
                      Pakistan
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Payment Methods */}
            <div>
              <h5 className="font-semibold mb-4">We Accept</h5>
              <div className="flex flex-wrap gap-3 cursor-pointer">
                {[
                  "Visa",
                  "Mastercard",
                  "PayPal",
                  "Apple Pay",
                  "Google Pay",
                  "Stripe",
                ].map((method) => (
                  <div
                    key={method}
                    className="px-4 py-2 bg-gray-800 rounded-lg"
                  >
                    <span className="text-sm font-medium">{method}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-4">
                All transactions are secure and encrypted
              </p>
            </div>

            {/* Mobile Apps */}
            <div>
              <h5 className="font-semibold mb-4">Download Our App</h5>
              <div className="space-y-3">
                <button className="w-full px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-between transition cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                      <span className="font-bold">A</span>
                    </div>
                    <div className="text-left">
                      <p className="font-medium">App Store</p>
                      <p className="text-sm text-gray-400">Download on the</p>
                    </div>
                  </div>
                  <ArrowRight size={18} />
                </button>
                <button className="w-full px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-between transition cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                      <span className="font-bold">G</span>
                    </div>
                    <div className="text-left">
                      <p className="font-medium">Google Play</p>
                      <p className="text-sm text-gray-400">Get it on</p>
                    </div>
                  </div>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400">
                &copy; {currentYear} ShopNow. All rights reserved.
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Built with <Heart size={12} className="inline text-red-400" />{" "}
                using React & Tailwind CSS
              </p>
            </div>

            <div className="flex items-center gap-6">
              <select className="bg-transparent text-gray-400 border-none focus:outline-none">
                <option value="en">🇺🇸 English</option>
                <option value="es">🇪🇸 Español</option>
                <option value="fr">🇫🇷 Français</option>
                <option value="de">🇩🇪 Deutsch</option>
              </select>

              <select className="bg-transparent text-gray-400 border-none focus:outline-none">
                <option value="usd">USD $</option>
                <option value="eur">EUR €</option>
                <option value="gbp">GBP £</option>
                <option value="pkr">PKR ₨</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
