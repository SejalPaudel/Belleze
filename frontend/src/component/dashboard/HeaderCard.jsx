// HeaderCard.jsx
import React, { useEffect, useState } from "react";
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
  const [user, setUser] = useState(() => getUser() || {
    username: "",
    email: "",
    profilePicture: "",
  });

  useEffect(() => {
    const handleUpdate = () => {
      setUser(getUser() || {
        username: "",
        email: "",
        profilePicture: "",
      });
    };

    window.addEventListener("userUpdated", handleUpdate);
    return () => window.removeEventListener("userUpdated", handleUpdate);
  }, []);

  const profileImage = user?.profilePicture
    ? `${import.meta.env.VITE_API_BASE_URL}${user.profilePicture}?t=${Date.now()}`
    : null;
    
  return (
    <div className="w-72 bg-white rounded-lg shadow-md p-5">

      {/* User Info */}
    <div className="flex flex-col items-center mb-6"> 
        <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden"> 
            {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="w-full h-full object-cover"
              onError={(e) => (e.target.style.display = "none")}
            />
          ) : (
            <span className="text-2xl text-gray-500 font-semibold">
              {user?.username?.charAt(0).toUpperCase()} 
            </span>
          )}
        </div> 
            <h2 className="mt-2 font-semibold text-gray-800">
                {user?.username}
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

        <Link to="/deleteuser" className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded text-red-600">
          <FaTrash /> Delete Account
        </Link>
      </div>
    </div>
  );
};

export default HeaderCard;
