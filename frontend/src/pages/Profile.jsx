import React, { useState } from "react";

const Profile = () => {
  const [user] = useState({
    username: "",
    email: "",
    phoneNumber: "",
    address: "",
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="bg-gradient-to-r from-pink-400 to-purple-400 rounded-2xl p-8 text-white flex items-center gap-6 mb-10">

         <div className="w-24 h-24 rounded-full overflow-hidden bg-transparent">
          <img
            src="/src/assets/user.png"
            alt="Profile"
            className="w-full h-full object-cover rounded-full"
          />
        </div>

      <div> 
        <h1 className="text-3xl font-bold"> 
          {user.username || "Full Name"} 
          </h1> 
          <p className="opacity-90"> 
            {user.email || "Email Address"} 
            </p> 
            </div> 
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">
              Personal Information
            </h2>

            <button className="text-pink-500 font-medium hover:underline">
              Edit
            </button>
          </div>

          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <span className="text-pink-500 text-lg">👤</span>
              <div>
                <p className="text-gray-500 text-sm">Username</p>
                <p className="font-medium">{user.username || "-"}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-pink-500 text-lg">📧</span>
              <div>
                <p className="text-gray-500 text-sm">Email</p>
                <p className="font-medium">{user.email || "-"}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-pink-500 text-lg">📞</span>
              <div>
                <p className="text-gray-500 text-sm">Phone Number</p>
                <p className="font-medium">{user.phoneNumber || "-"}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-purple-500 text-lg">📍</span>
              <div>
                <p className="text-gray-500 text-sm">Address</p>
                <p className="font-medium">
                  {user.address || "-"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;