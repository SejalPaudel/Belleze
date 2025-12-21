// Header.jsx
import React from 'react';

const Header = () => {
  return (
    <header className="bg-pink-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-gray-800">Belleze</div>

        {/* Navigation Links */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <a href="/" className="hover:text-pink-600">Home</a>
          <a href="/shop" className="hover:text-pink-600">Shop</a>
          <a href="/products" className="hover:text-pink-600">Products</a>
          <a href="/best-sellers" className="hover:text-pink-600">Best Sellers</a>
          <a href="/about" className="hover:text-pink-600">About</a>
          <a href="/contact" className="hover:text-pink-600">Contact</a>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-4 text-gray-600">
          <button><i className="fas fa-search"></i></button>
          <button><i className="fas fa-shopping-bag"></i></button>
          <button><i className="fas fa-user"></i></button>
          <button><i className="fas fa-heart"></i></button>
          <button className="relative">
            <i className="fas fa-bell"></i>
            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1">0</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;