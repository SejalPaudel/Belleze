import { useState } from "react";

export default function EnterShippingDetails() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");

  return (
    <div className="min-h-screen w-full bg-pink-50 flex items-center justify-center px-6">
      
      <div className="w-full max-w-2xl bg-pink-100 rounded-[2.5rem] shadow-lg p-10 md:p-14">

        <h1 className="text-4xl font-semibold text-pink-900 mb-10 text-center">
          📦 Shipping Details
        </h1>

        <div className="space-y-7">

          {/* Full Name */}
          <div>
            <label className="block text-pink-900 font-medium mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-pink-900 font-medium mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-pink-900 font-medium mb-2">
              Street Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter street address"
              className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
            />
          </div>

          {/* City */}
          <div>
            <label className="block text-pink-900 font-medium mb-2">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city"
              className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
            />
          </div>

          {/* Postal Code */}
          {/* <div>
            <label className="block text-pink-900 font-medium mb-2">
              Postal Code
            </label>
            <input
              type="text"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              placeholder="Enter postal code"
              className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
            />
          </div> */}

          {/* Button */}
          <button className="w-full mt-6 bg-pink-600 text-white py-4 rounded-2xl text-lg hover:bg-pink-700 transition">
            Save Shipping Details
          </button>


        </div>
      </div>
    </div>
  );
}
