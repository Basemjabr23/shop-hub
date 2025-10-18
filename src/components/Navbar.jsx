import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { getCartCount } = useContext(CartContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-teal-600 to-cyan-600 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-white p-2 rounded-lg">
              <span className="text-2xl font-bold text-blue-600">🛒</span>
            </div>
            <span className="text-white text-2xl font-bold hidden sm:block">
              ShopHub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-white hover:text-gray-200 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-white hover:text-gray-200 transition-colors font-medium"
            >
              Products
            </Link>
            <Link
              to="/cart"
              className="relative text-white hover:text-gray-200 transition-colors"
            >
              <FaShoppingCart className="text-2xl" />
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {getCartCount()}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white text-2xl"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="block text-white hover:text-gray-200 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/products"
              onClick={() => setIsMenuOpen(false)}
              className="block text-white hover:text-gray-200 transition-colors font-medium"
            >
              Products
            </Link>
            <Link
              to="/cart"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-2 text-white hover:text-gray-200 transition-colors font-medium"
            >
              <FaShoppingCart />
              Cart ({getCartCount()})
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
