import React, { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { saveShippingApi, getSavedShippingApi } from "../services/api";

const EnterShippingDetails = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [shippingLoaded, setShippingLoaded] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
  });

  // Load saved shipping if available
  useEffect(() => {
    const fetchShipping = async () => {
      try {
        const response = await getSavedShippingApi();
        if (response.data.success && response.data.data) {
          setFormData(response.data.data);
          setShippingLoaded(true);
        }
      } catch (err) {
        console.error("Failed to fetch saved shipping:", err);
      }
    };
    fetchShipping();
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveDetails = async (e) => {
    e.preventDefault();
    setLoading(true);
    const loadingToast = toast.loading("Saving shipping details...");

    try {
      // Save shipping details
      const response = await saveShippingApi(formData);

      if (response.data.success) {
        toast.success(response.data.message || "Details saved! ✨", { id: loadingToast });
        setTimeout(() => navigate("/placeorders"), 1200);
      } else {
        toast.error(response.data.message || "Failed to save shipping", { id: loadingToast });
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || err.message || "Failed to save shipping", { id: loadingToast });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-pink-50 flex items-center justify-center px-6">
      <Toaster position="top-right" />
      <div className="w-full max-w-2xl bg-pink-100 rounded-[2.5rem] shadow-lg p-10 md:p-14">
        <h1 className="text-4xl font-semibold text-pink-900 mb-10 text-center">📦 Shipping Details</h1>

        <form onSubmit={handleSaveDetails} className="space-y-7">
          {["fullName","phone","address","city"].map(field => (
            <div key={field}>
              <label className="block text-pink-900 font-medium mb-2">
                {field === "fullName" ? "Full Name" : field === "phone" ? "Phone Number" : field === "address" ? "Street Address" : "City"}
              </label>
              {field === "address" ? (
                <textarea
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  rows="2"
                  required
                  placeholder={`Enter ${field}`}
                  className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
                />
              ) : (
                <input
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  required
                  placeholder={`Enter ${field}`}
                  className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
                />
              )}
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className={`w-full mt-6 py-4 rounded-2xl text-lg font-semibold transition 
              ${loading ? "bg-pink-100 text-pink-300 cursor-not-allowed" : "bg-pink-600 text-white hover:bg-pink-700"}`}
          >
            {loading ? "Saving..." : "Save & Continue"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EnterShippingDetails;
