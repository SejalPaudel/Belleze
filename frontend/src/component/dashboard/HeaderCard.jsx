// HeaderCard.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaHeart,
  FaBoxOpen,
  FaShoppingCart,
  FaTruck,
  FaSignOutAlt,
  FaTrash,
  FaKey,
} from "react-icons/fa";
import { getUser } from "../../protected/Auth";
import { logout } from "../../services/auth";

const HeaderCard = () => {
  const user = getUser();

  return (
    <div className="w-72 bg-white rounded-lg shadow-md p-5">

      {/* User Info */}
      <div className="flex flex-col items-center mb-6">
        <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-2xl text-gray-500">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <h2 className="mt-2 font-semibold text-gray-800">
          {user?.name}
        </h2>
        <p className="text-sm text-gray-500">
          {user?.email}
        </p>
        <Link to="/editprofile" className="mt-1 text-sm text-pink-500 hover:underline">
          Edit Profile → </Link>
      </div>

      {/* Menu Items */}
      <div className="flex flex-col gap-2">
        <Link to="/profile" className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded">
          <FaUser />Profile</Link>

        <Link to="/wishlist" className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded">
          <FaHeart className="text-pink-500" /> Wishlist
        </Link>

        <Link to="/orders" className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded">
          <FaBoxOpen />Orders</Link>

        <Link to="/viewcart" className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded">
          <FaShoppingCart className="text-blue-500" /> Cart
        </Link>

        <Link to="/shipping" className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded">
          <FaTruck />Shipping</Link>

        <Link to="/changepassword" className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded text-red-500">
          <FaKey />Update Password</Link>

        <button
          onClick={logout}
          className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded text-red-500">
          <FaSignOutAlt /> Logout
        </button>

        <Link to="/delete-account" className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded text-red-600">
          <FaTrash /> Delete Account
        </Link>
      </div>
    </div>
  );
};

export default HeaderCard;
