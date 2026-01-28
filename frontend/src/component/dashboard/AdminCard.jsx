import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaPlusCircle,
  FaShoppingCart,
  FaSignOutAlt,
  FaUser,
  FaTrash,
} from "react-icons/fa";
import { getUser } from "../../protected/Auth";
import { logout } from "../../services/auth";

const AdminCard = () => {
  const admin = getUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="w-72 bg-white rounded-lg shadow-md p-5 min-h-[600px] flex flex-col justify-between">
      <div className="flex flex-col items-center mb-6">
        <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center text-2xl text-pink-500">
          {admin?.username?.charAt(0).toUpperCase()}
        </div>

        <h2 className="mt-2 font-semibold text-gray-800">
          {admin?.username || "Admin"}
        </h2>

        <p className="text-sm text-gray-500">{admin?.email}</p>
      </div>

      <div className="flex flex-col gap-2">
        <Link
          to="/addproduct"
          className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded"
        >
          <FaPlusCircle /> Add Product
        </Link>

        <Link
          to="/adminprofile"
          className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded"
        >
          <FaUser /> Profile
        </Link>

        <Link
          to="/viewadminorder"
          className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded"
        >
          <FaShoppingCart /> Orders
        </Link>

        <Link
          to="/viewallusers"
          className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded"
        >
          <FaUsers /> Users
        </Link>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded text-red-500"
        >
          <FaSignOutAlt /> Logout
        </button>

        <Link
          to="/delete-account"
          className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded text-red-600"
        >
          <FaTrash /> Delete Account
        </Link>
      </div>

      {/* Bottom placeholder for future content */}
      <div className="mt-6 h-20 bg-white rounded"></div>
    </div>
  );
};

export default AdminCard;
