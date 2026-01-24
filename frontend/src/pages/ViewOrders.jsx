import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getOrdersApi } from "../services/api"; // Assuming you have this service

export default function ViewOrders() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("All Orders");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const tabs = ["All Orders", "Pending", "Processing", "Completed"];

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await getOrdersApi();
        if (response.data.success) {
          setOrders(response.data.orders);
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const filteredOrders = filter === "All Orders" 
    ? orders 
    : orders.filter(order => order.status === filter);

  return (
    <div className="min-h-screen w-full bg-pink-50 flex flex-col items-center py-12 px-6">
      <div className="w-full max-w-4xl bg-white rounded-[2.5rem] shadow-lg p-8 md:p-12">
        
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-semibold text-pink-900 mb-2">Orders</h1>
          <p className="text-pink-700 opacity-70">Manage your placed orders.</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-6 md:space-x-10 border-b-2 border-pink-100 mb-10 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`pb-4 text-lg font-medium whitespace-nowrap transition-all duration-300 ${
                filter === tab
                  ? "text-pink-600 border-b-4 border-pink-600"
                  : "text-pink-300 hover:text-pink-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Orders Content Area */}
        <div className="min-h-[300px] flex flex-col items-center justify-center bg-pink-50/50 rounded-[2rem] border-2 border-dashed border-pink-200 p-10">
          {loading ? (
            <div className="animate-pulse text-pink-400 font-medium text-xl">
              Loading orders...
            </div>
          ) : filteredOrders.length > 0 ? (
            <div className="w-full space-y-4">
              {filteredOrders.map((order) => (
                <div 
                    key={order._id} 
                    className="w-full bg-white p-6 rounded-2xl shadow-sm border border-pink-100 flex justify-between items-center"
                >
                  <div>
                    <p className="font-bold text-pink-900 text-lg">Order #{order._id.slice(-6)}</p>
                    <p className="text-pink-500">{order.city}</p>
                  </div>
                  <span className="px-4 py-1 bg-pink-100 text-pink-600 rounded-full font-semibold">
                    {order.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center">
              <span className="text-2xl mb-4 block">🔍</span>
              <p className="text-pink-900/60 font-semibold text-xl">No Orders Found</p>
            </div>
          )}
        </div>

        {/* Action Button */}
        <button 
          onClick={() => navigate("/shop")}
           className="mt-10 w-full md:w-auto px-10 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 
            bg-pink-100 text-pink-600 hover:bg-pink-200 hover:text-pink-700 border border-pink-200"
            >
             ← Return to Shop
        </button>
      </div>
    </div>
  );
}