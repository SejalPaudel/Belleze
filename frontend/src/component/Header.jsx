import React from 'react';
import { Link } from "react-router-dom";
import { 
  FaSearch, 
  FaShoppingBag, 
  FaUser, 
  FaSignInAlt,
  FaBell 
} from "react-icons/fa";

const Header = () => {
  return (
    <header className="bg-pink-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-2xl font-bold text-gray-800">Belleze</div>

        {/* Navigation Links */}
        <nav className="flex space-x-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-pink-600">Home</Link>
          <Link to="/shop" className="hover:text-pink-600">Shop</Link>
          <Link to="/products" className="hover:text-pink-600">Products</Link>
          <Link to="/best-sellers" className="hover:text-pink-600">Best Sellers</Link>
          <Link to="/about" className="hover:text-pink-600">About</Link>
          <Link to="/contact" className="hover:text-pink-600">Contact</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-4 text-gray-600">
          <Link to="/search" className="hover:text-pink-600 transition text-lg">
            <FaSearch />
          </Link>

          <Link to="/cart" className="hover:text-pink-600 transition text-lg">
            <FaShoppingBag />
          </Link>

          <Link to="/profile" className="hover:text-pink-600 transition text-lg">
            <FaUser />
          </Link>

          <Link to="/login" className="relative hover:text-pink-600 transition text-lg">
            <FaSignInAlt />
            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
              0
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;