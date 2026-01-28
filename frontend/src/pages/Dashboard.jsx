import React, { useState, useEffect } from "react";
import DashboardMain from "../component/dashboard/DashboardMain";
import QuickAccessCard from "../component/dashboard/QuickAccessCard";
import { fetchProducts, fetchCategories, addToCartApi, addToWishListApi, getProductsByCategoryApi } from "../services/api";
import { Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

const UserDashboard = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  // Fetch products and categories on mount
  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      try {
        const [productRes, categoryRes] = await Promise.all([
          fetchProducts(),
          fetchCategories()
        ]);
        setProducts(productRes.data.results || []);
        setCategories(categoryRes.data.data || []);
      } catch (error) {
        console.error("Dashboard API Error:", error.message);
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  useEffect(() => {
    setFilteredProducts(products); // default shows all
  }, [products]);

  const handleCategoryClick = async (categoryName) => {
    try {
      if (!categoryName) return setFilteredProducts(products);

      const res = await getProductsByCategoryApi(categoryName);
      setFilteredProducts(res.data.results || []);
    } catch (error) {
      console.error("Category filter error:", error.message);
      toast.error("Failed to filter by category");
    }
  };

  // Add product to cart
  const handleAddToCart = async (productId) => {
    if (cartItems.some((item) => item.productId === productId)) {
      toast.error("Product already exists in cart");
      return;
    }

    try {
      const response = await addToCartApi({ productId, quantity: 1 });
      toast.success("Added to cart!");
      setCartItems((prev) => [...prev, { productId, quantity: 1 }]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add to cart");
    }
  };


  // Add product to wishlist
  const handleAddToWishlist = async (productId) => {
    try {
      await addToWishListApi({ productId });
      toast.success("Added to wishlist!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add to wishlist");
    }
  };

  return (
    <div className="w-full bg-pink-50 min-h-screen px-6 md:px-16 py-12">
      <Toaster/>

      {/* Welcome Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-wide text-gray-600">
            Unleash Your Natural Beauty
          </p>
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 leading-snug">
            Welcome Back! <br /> Shine Bright Today
          </h1>
          <p className="text-gray-600 max-w-md">
            Discover our premium makeup and skincare collection designed to make you feel confident and beautiful every day.
          </p>
          <Link to="/about" className="flex items-center gap-2 border border-gray-500 px-6 py-2 text-sm text-gray-800 hover:bg-gray-900 hover:text-white transition rounded-md">
            Explore Now →
          </Link>
        </div>
        <div className="flex justify-center md:justify-end">
          <img src="/src/assets/dashpic.jpg" alt="Hero" className="w-full max-w-md h-auto rounded-xl shadow-lg object-cover" />
        </div>
      </div>

      {/* Quick Access Card */}
      <div className="max-w-7xl mx-auto mt-12">
        <QuickAccessCard />
      </div>

      {/* Main Dashboard */}
      <div className="max-w-7xl mx-auto mt-16">
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <DashboardMain
            products={products}
            categories={categories}
            filteredProducts={filteredProducts}
            handleAddToCart={handleAddToCart}
            handleAddToWishlist={handleAddToWishlist}
            onCategoryClick={handleCategoryClick}
          />
        )}
      </div>
    </div>
  );
};

export default UserDashboard;

