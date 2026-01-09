import React, { useState } from 'react';
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Login = () => {
   const navigate = useNavigate();

   const [formData, setFormData] = useState({
    email: "",
    password: "",
   });

   const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

   const validate = () => {
    if (!formData.email) {
      toast.error("Email is required");
      return false;
    }
    if (!formData.password) {
      toast.error("Password is required");
      return false;
    }
    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting login:", formData);

    if (!validate()) return;

    try {
      const response = await loginUser(formData);
      console.log("API response:", response.data);

      if (!response?.data?.token) {
        return toast.error(response?.data?.message || "Login failed");
      }

      localStorage.setItem("token", response.data.token);
      toast.success(response.data.message);

      const decoded = jwtDecode(response.data.token);
      console.log("Decoded token:", decoded);

      decoded.role === "admin"
        ? navigate("/admindash")
        : navigate("/");

    } catch (error) {
      console.error("Login error:", error);
      toast.error("Something went wrong");
    }
  };

  
  return (
    <div className="flex min-h-screen">
      <div className="flex-1 bg-gray-900 text-white flex flex-col justify-center items-center p-10 relative">
        <h1 className="text-4xl font-bold mb-6 text-center">Manage your beauty</h1>
        <p className="text-center mb-10">Global beauty solutions made simple</p>
        <img
          src="\src\assets\bg.jpg"
          alt="App preview"
          className="w-72 md:w-96"
        />
      </div>
      
      <div className="flex-1 flex flex-col justify-center items-center p-10 bg-white rounded-l-3xl shadow-lg">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-semibold mb-6">Sign In</h2>

          <form className="space-y-5">
            <div>
              <input
                type="text"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                required
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                required
              />
            </div>

            <div className="text-right">
              <a href="/forgot-password" className="text-pink-500 hover:underline text-sm">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 to-pink-400 text-white py-3 rounded-lg hover:opacity-90 transition"
            >
              Sign In
            </button>
          </form>

          <p className="text-center mt-6 text-gray-500 text-sm">
            Don't have an account?{" "}
            <a href="/signup" className="text-pink-500 hover:underline">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
