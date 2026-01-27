import { useState } from "react";
import { changePasswordApi } from "../services/api";

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (formData.newPassword !== formData.confirmPassword) {
      return setStatus({ type: "error", message: "Passwords do not match" });
    }

    if (formData.newPassword.length < 6) {
      return setStatus({
        type: "error",
        message: "Password must be at least 6 characters",
      });
    }

    setLoading(true);

    try {
      const { data } = await changePasswordApi({
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      });

      setStatus({ type: "success", message: data.message });
      setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      console.error("CHANGE PASSWORD ERROR:", error.response?.data);
      setStatus({
        type: "error",
        message:
          error.response?.data?.message || "Failed to update password",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center p-6">
      <form
        onSubmit={handleUpdate}
        className="bg-white p-10 rounded-[2rem] shadow-xl w-full max-w-md space-y-5"
      >
        <h2 className="text-2xl font-bold text-pink-900 text-center">
          🔐 Update Password
        </h2>

        {status.message && (
          <div
            className={`p-3 rounded-lg text-center text-sm ${
              status.type === "error"
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {status.message}
          </div>
        )}

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Current Password"
          className="w-full p-4 rounded-xl border"
          value={formData.currentPassword}
          onChange={(e) =>
            setFormData({ ...formData, currentPassword: e.target.value })
          }
          required
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="New Password"
          className="w-full p-4 rounded-xl border"
          value={formData.newPassword}
          onChange={(e) =>
            setFormData({ ...formData, newPassword: e.target.value })
          }
          required
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Confirm New Password"
          className="w-full p-4 rounded-xl border"
          value={formData.confirmPassword}
          onChange={(e) =>
            setFormData({ ...formData, confirmPassword: e.target.value })
          }
          required
        />

        <label className="flex items-center gap-2 text-sm text-pink-700">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
          />
          Show passwords
        </label>

        <button
          disabled={loading}
          className="w-full bg-pink-600 text-white py-4 rounded-xl font-bold disabled:opacity-50"
        >
          {loading ? "Updating..." : "Save New Password"}
        </button>
      </form>
    </div>
  );
}

export default ChangePassword;