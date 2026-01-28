import React from "react";
import HeaderCard from "../component/dashboard/HeaderCard"; // adjust path
import { Link } from "react-router-dom";
import { getWishListApi, moveToCartApi, removeFromWishListApi } from "../services/api";
import toast from "react-hot-toast";
import { useState } from "react";
import { useEffect } from "react";

const Wishlist = ({ user }) => {

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetching wishlist
  const fetchWishlist = async () => {
    try {
      const res = await getWishListApi();
      if (res.data.success) {
        setWishlist(res.data.wishlist);
      }
    } catch (error) {
      toast.error("Failed to load wishlist.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  // Removing products from wishlist
  const handleRemove = async (productId) => {
    try {
      const res = await removeFromWishListApi(productId);
      if (res.data.success) {
        setWishlist((prev) => prev.filter(item => item.Product.product_id !== productId));
        toast.success("Product removed from wishlist.");
        window.location.reload()
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to remove product from wishlist.");
    }
  };

  // Move to cart, product will be removed from wishlist
  const handleMoveToCart = async (productId) => {
    try {
      const res = await moveToCartApi(productId);
      if (res.data.success) {
        setWishlist((prev) => prev.filter(item => item.Product.product_id !== productId));
        toast.success("Moved to cart!");
        window.location.reload()
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error("Move to cart error:", error);
      toast.error(error.response?.data?.message || "Failed to move product to cart.");
    }
  };

  if (loading) return <p className="p-6 text-gray-600">Loading wishlist...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
        <div className="lg:w-72 flex-shrink-0">
          <HeaderCard user={user} />
        </div>

        {/* Wishlist Area */}
        <div className="flex-1">
          <h2 className="text-3xl font-semibold mb-6">My Wishlist</h2>

          {wishlist.length === 0 ? (
            <p className="text-gray-600">Your wishlist is empty.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
              {wishlist.map((item) => {
                const product = item.Product;
                if (!product) return null; 
                return (
                <div
                  key={item.wishlist_id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
                >
                  <img
                    src={`${import.meta.env.VITE_API_BASE_URL}${product.thumbnail}`}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-medium text-lg">{product.name}</h3>
                    <p className="text-pink-600 font-semibold mt-1">
                      ${product.price}
                    </p>

                    <p
                      className={`text-sm mt-1 ${product.stock > 0 ? "text-green-600" : "text-red-500"
                        }`}
                    >
                      {product.stock > 0 ? "In Stock" : "Out of Stock"}
                    </p>

                    <div className="mt-3 flex justify-between items-center">
                      <Link
                        to={`/product/${product.product_id}`}
                        className="text-blue-500 hover:underline text-sm"
                      >
                        View
                      </Link>
                      <div className="flex gap-2">
                        <button className="text-red-500 hover:text-red-700 text-sm"
                          onClick={() => handleRemove(product.product_id)}>
                          Remove
                        </button>
                        {product.stock > 0 && (
                          <button className="bg-pink-500 hover:bg-pink-600 text-white text-sm px-2 py-1 rounded"
                            onClick={() => handleMoveToCart(product.product_id)}>
                            Move to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
