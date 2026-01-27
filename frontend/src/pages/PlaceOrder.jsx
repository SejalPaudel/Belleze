import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrderApi } from "../services/api";
import toast from 'react-hot-toast';

const PlaceOrder = ({ cartItems, clearCart, totalAmount }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "Kathmandu",
    payment_method: "Cash on Delivery",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOrder = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) return toast.error("Please enter your full name");
    if (!formData.phone.trim()) return toast.error("Please enter your phone number");
    if (!formData.address.trim()) return toast.error("Please enter your detailed address");
    if (!formData.city.trim()) return toast.error("Please enter your city");

    if (!cartItems || cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    setLoading(true);
    const loadingToast = toast.loading("Processing your order...");

    const user = JSON.parse(localStorage.getItem("user"));
    const orderData = {
      user_id: user?.id || 1, 
      ...formData,
      total_amount: totalAmount,
      order_items: cartItems,
    };

    try {
      const response = await placeOrderApi(orderData);
      
      if (response.data.success) {
        clearCart(); 
        toast.success("Order Placed Successfully! 🛒", { id: loadingToast });
        //Navigate to userdash
        setTimeout(() => {
          navigate("/userdash"); 
        }, 1500);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Order Failed.";
      toast.error(errorMsg, { id: loadingToast });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-pink-50/50 flex flex-col items-center py-12 px-6">
      <div className="w-full max-w-2xl bg-white rounded-[2.5rem] shadow-sm p-10 md:p-14 border border-pink-100">
        
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-semibold text-pink-800 mb-2">Checkout</h1>
          <p className="text-pink-400 text-sm font-medium tracking-wide uppercase">Confirm your purchase</p>
        </div>

        <form onSubmit={handleOrder} className="space-y-6">
          
          <div className="space-y-4">
            <div>
              <label className="block text-pink-800 text-sm font-medium mb-2 ml-1">Recipient Name</label>
              <input 
                name="fullName" 
                placeholder="Enter full name" 
                onChange={handleChange}
                className="w-full px-6 py-4 rounded-2xl border border-pink-100 bg-pink-50/20 focus:bg-white focus:border-pink-200 outline-none transition-all placeholder:text-pink-200" 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-pink-800 text-sm font-medium mb-2 ml-1">Phone Number</label>
                <input 
                  name="phone" 
                  placeholder="98********" 
                  onChange={handleChange}
                  className="w-full px-6 py-4 rounded-2xl border border-pink-100 bg-pink-50/20 focus:bg-white focus:border-pink-200 outline-none transition-all placeholder:text-pink-200" 
                />
              </div>
              <div>
                <label className="block text-pink-800 text-sm font-medium mb-2 ml-1">City</label>
                <input 
                  name="city" 
                  value={formData.city} 
                  onChange={handleChange}
                  className="w-full px-6 py-4 rounded-2xl border border-pink-100 bg-pink-50/20 focus:bg-white focus:border-pink-200 outline-none transition-all" 
                />
              </div>
            </div>

            <div>
              <label className="block text-pink-800 text-sm font-medium mb-2 ml-1">Detailed Address</label>
              <textarea 
                name="address" 
                rows="2" 
                placeholder="Street name, House No." 
                onChange={handleChange}
                className="w-full px-6 py-4 rounded-2xl border border-pink-100 bg-pink-50/20 focus:bg-white focus:border-pink-200 outline-none transition-all placeholder:text-pink-200" 
              />
            </div>
          </div>

          <div className="p-4 bg-pink-50/50 border border-pink-100 rounded-2xl flex items-center justify-between">
            <span className="text-pink-700 text-sm font-medium">Payment Method:</span>
            <span className="text-pink-500 font-bold text-sm">
               💵 Cash on Delivery
            </span>
          </div>

          <div className="pt-6">
             <button 
                type="submit"
                disabled={loading}
                className={`w-full py-5 rounded-2xl text-lg font-bold transition-all duration-300
                  ${loading 
                    ? "bg-pink-100 text-pink-300 cursor-not-allowed" 
                    : "bg-pink-200 text-pink-800 hover:bg-pink-300 active:scale-[0.98] shadow-sm hover:shadow-pink-100"}`}
              >
                {loading ? "Placing Order..." : `Place Order (Rs. ${totalAmount})`}
              </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PlaceOrder;