import React from "react";
import HeaderCard from "../component/dashboard/HeaderCard"; // adjust path
import { Link } from "react-router-dom";


const Wishlist = ({ user }) => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-72 flex-shrink-0">
          <HeaderCard user={user} />
        </div>

        {/* Wishlist Area */}
        <div className="flex-1">
          <h2 className="text-3xl font-semibold mb-6">My Wishlist</h2>

          {wishlistData.length === 0 ? (
            <p className="text-gray-600">Your wishlist is empty.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
              {wishlistData.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-medium text-lg">{product.name}</h3>
                    <p className="text-pink-600 font-semibold mt-1">
                      ${product.price}
                    </p>
                    <div className="mt-3 flex justify-between items-center">
                      <Link
                        to={`/product/${product.id}`}
                        className="text-blue-500 hover:underline text-sm"
                      >
                        View
                      </Link>
                      <button
                        className="text-red-500 hover:text-red-700 text-sm"
                        onClick={() =>
                          alert("Remove functionality coming soon!")
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
