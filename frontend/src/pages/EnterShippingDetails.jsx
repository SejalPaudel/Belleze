import React, { useState } from "react";
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom"; 
import { saveShippingApi } from "../services/api";

const EnterShippingDetails =() => {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");

  const navigate = useNavigate(); 

  const handleSaveDetails = async (e) => {
    e.preventDefault();

    const shippingData = {
      fullName: fullName,
      phone: phone,
      address: address,
      city: city,
    };

    const loadingToast = toast.loading("Saving details...");

    try {
      const response = await saveShippingApi(shippingData);

      if (response.data.success) {
        toast.success(response.data.message || "Details saved! ✨", { id: loadingToast });
        
        //  Navigate to payment page 
        setTimeout(() => {
          navigate("/payment");
        }, 1500);

      }
    } catch (error) {
      console.error("Error:", error);
      const errorMessage = error.response?.data?.message || "Something went wrong.";
      toast.error(errorMessage, { id: loadingToast });
    }
  };

  return (
    <div className="min-h-screen w-full bg-pink-50 flex items-center justify-center px-6">
      <div className="w-full max-w-2xl bg-pink-100 rounded-[2.5rem] shadow-lg p-10 md:p-14">
        
        <h1 className="text-4xl font-semibold text-pink-900 mb-10 text-center">
          📦 Shipping Details
        </h1>

        <form onSubmit={handleSaveDetails} className="space-y-7">

          <div>
            <label className="block text-pink-900 font-medium mb-2">Full Name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
            />
          </div>

          <div>
            <label className="block text-pink-900 font-medium mb-2">Phone Number</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
            />
          </div>

          <div>
            <label className="block text-pink-900 font-medium mb-2">Street Address</label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter street address"
              className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
            />
          </div>

          <div>
            <label className="block text-pink-900 font-medium mb-2">City</label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city"
              className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
            />
          </div>

          <button 
            type="submit"
            className="w-full mt-6 bg-pink-600 text-white py-4 rounded-2xl text-lg hover:bg-pink-700 transition font-semibold"
          >
            Save & Continue to Payment
          </button>
        </form>
      </div>
    </div>
  );
}

export default EnterShippingDetails;