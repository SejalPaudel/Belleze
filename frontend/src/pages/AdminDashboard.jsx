import React from "react";
import { useNavigate } from "react-router-dom";
import { FiBox, FiUsers, FiPlusCircle, FiShoppingCart, FiSettings, FiLogOut } from "react-icons/fi";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const menuItems = [
    { title: "Add Product", icon: <FiPlusCircle />, route: "/addproduct" },
    { title: "View Products", icon: <FiBox />, route: "/viewcategories" },
    { title: "View Orders", icon: <FiShoppingCart />, route: "/vieworders" },
    { title: "View Users", icon: <FiUsers />, route: "/viewallusers" },
    { title: "Settings", icon: <FiSettings />, route: "/changepassword" },
  ];

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="px-6 py-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-pink-400">Admin Dashboard</h1>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-4">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => navigate(item.route)}
              className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-gray-700 hover:bg-indigo-600 hover:text-white transition-colors duration-200"
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.title}</span>
            </button>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-gray-200">
          <button
            onClick={() => alert("Logout clicked")}
            className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-red-600 hover:bg-red-100 transition-colors duration-200"
          >
            <FiLogOut />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div
            className="bg-white rounded-lg p-6 shadow cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate("/viewcategories")}
          >
            <p className="text-sm text-gray-500">Total Products</p>
            <p className="text-3xl font-bold text-pink-400">125</p>
            <p className="text-green-500 mt-1 text-sm">▲ 10.23% than last month</p>
          </div>

          <div
            className="bg-white rounded-lg p-6 shadow cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate("/vieworders")}
          >
            <p className="text-sm text-gray-500">Total Orders</p>
            <p className="text-3xl font-bold text-pink-400">89</p>
            <p className="text-green-500 mt-1 text-sm">▲ 20.50% than last month</p>
          </div>

          <div
            className="bg-white rounded-lg p-6 shadow cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate("/viewallusers")}
          >
            <p className="text-sm text-gray-500">Total Users</p>
            <p className="text-3xl font-bold text-pink-400">42</p>
            <p className="text-green-500 mt-1 text-sm">▲ 30.33% than last month</p>
          </div>

          <div
            className="bg-white rounded-lg p-6 shadow cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate("/addproduct")}
          >
            <p className="text-sm text-gray-500">Add Product</p>
            <p className="text-3xl font-bold text-pink-400">+</p>
            <p className="text-gray-500 mt-1 text-sm">Quickly add new products</p>
          </div>
        </div>

      </main>
    </div>
  );
}
