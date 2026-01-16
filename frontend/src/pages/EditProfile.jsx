import React from "react";

const EditProfile = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden">

        <div className="bg-gradient-to-r from-pink-400 to-purple-400 p-6 text-white">
          <h2 className="text-xl font-bold">Edit Personal Information</h2>
          <p className="text-sm opacity-90">Update your details</p>
        </div>

        <div className="p-6 space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border rounded-xl px-4 py-3"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full border rounded-xl px-4 py-3"
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="w-full border rounded-xl px-4 py-3"
          />

          <input
            type="text"
            placeholder="Address"
            className="w-full border rounded-xl px-4 py-3"
          />
        </div>

        <div className="p-6 flex gap-4">
          <button className="w-1/2 border rounded-xl py-3">
            Cancel
          </button>

          <button className="w-1/2 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-xl py-3">
            Save Changes
          </button>
        </div>

      </div>
    </div>
  );
};

export default EditProfile;
