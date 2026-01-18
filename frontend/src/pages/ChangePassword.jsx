import { useState } from "react";

export default function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <div className="min-h-screen w-full bg-pink-50 flex items-center justify-center px-6">
      
      <div className="w-full max-w-2xl bg-pink-100 rounded-[2.5rem] shadow-lg p-10 md:p-14">

        <h1 className="text-4xl font-semibold text-pink-900 mb-10 text-center">
          🔐 Change Password
        </h1>

        <div className="space-y-7">

          {/* Current Password */}
          <div>
            <label className="block text-pink-900 font-medium mb-2">
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
            />
          </div>

          {/* New Password */}
          <div>
            <label className="block text-pink-900 font-medium mb-2">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-pink-900 font-medium mb-2">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className="w-full px-6 py-4 rounded-2xl border-2 border-pink-300 focus:outline-none focus:border-pink-500 bg-pink-50"
            />
          </div>

          {/* Button */}
          <button className="w-full mt-6 bg-pink-600 text-white py-4 rounded-2xl text-lg hover:bg-pink-700 transition">
            Update Password
          </button>

          {/* Info */}
          <p className="text-sm text-pink-700 text-center mt-4">
             Make sure your password is strong and secure
          </p>

        </div>
      </div>
    </div>
  );
}
