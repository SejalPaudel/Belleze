import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUser } from "../../protected/Auth";

const HeaderProfile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getUser()); 
  }, []);

  if (!user) {
    return (
      <Link to="/login" className="hover:text-pink-600 transition text-lg">
        Login
      </Link>
    );
  }

  return (
    <div className="relative group">
      {/* Display user name */}
      <span className="cursor-pointer font-medium text-gray-800">
        Hi, {user.name}
      </span>

      {/* Dropdown menu */}
      <div
        className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg opacity-0 invisible
                   group-hover:opacity-100 group-hover:visible transition"
      >
        <Link
          to="/profile"
          className="block px-4 py-2 hover:bg-gray-100"
        >
          Profile
        </Link>
        <Link
          to="/wishlist"
          className="block px-4 py-2 hover:bg-gray-100"
        >
          Wishlist
        </Link>
        <Link
          to="/orders"
          className="block px-4 py-2 hover:bg-gray-100"
        >
          Orders
        </Link>
        <Link
          to="/cart"
          className="block px-4 py-2 hover:bg-gray-100"
        >
          Cart
        </Link>
        <Link
          to="/shipping"
          className="block px-4 py-2 hover:bg-gray-100"
        >
          Shipping
        </Link>

        <button
          onClick={() => {
            localStorage.removeItem("token"); // log out
            window.location.href = "/login";
          }}
          className="w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default HeaderProfile;
