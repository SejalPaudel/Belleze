// import { useState } from "react";

// export default function ChangePassword() {
//   const [formData, setFormData] = useState({
//     currentPassword: "",
//     newPassword: "",
//     confirmPassword: "",
//   });
  
//   const [showPassword, setShowPassword] = useState(false);
//   const [status, setStatus] = useState({ type: "", message: "" });
//   const [loading, setLoading] = useState(false);

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     setStatus({ type: "", message: "" });

    
//     if (formData.newPassword !== formData.confirmPassword) {
//       return setStatus({ type: "error", message: "New passwords do not match!" });
//     }

//     if (formData.newPassword.length < 6) {
//       return setStatus({ type: "error", message: "Password must be at least 6 characters." });
//     }

//     setLoading(true);

//     try {
      
//       const storedUserId = localStorage.getItem("userId");

//       if (!storedUserId) {
//         setLoading(false);
//         return setStatus({ type: "error", message: "User session not found. Please log in again." });
//       }

//       // 3. API Call
//       const response = await fetch("http://localhost:5000/api/user/change-password", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
         
//         },
//         body: JSON.stringify({
//           userId: storedUserId,
//           currentPassword: formData.currentPassword,
//           newPassword: formData.newPassword
//         }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setStatus({ type: "success", message: data.message });
//         setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" });
//       } else {
//         setStatus({ type: "error", message: data.message });
//       }
//     } catch (err) {
//       setStatus({ type: "error", message: "Server connection failed." });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-pink-50 flex items-center justify-center p-6">
//       <form onSubmit={handleUpdate} className="bg-white p-10 rounded-[2rem] shadow-xl w-full max-w-md space-y-5">
//         <h2 className="text-2xl font-bold text-pink-900 text-center">🔐 Update Password</h2>

//         {status.message && (
//           <div className={`p-3 rounded-lg text-center text-sm ${status.type === "error" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>
//             {status.message}
//           </div>
//         )}

//         <div className="space-y-4">
//           <input
//             type={showPassword ? "text" : "password"}
//             placeholder="Current Password"
//             className="w-full p-4 rounded-xl border border-pink-100 bg-pink-50/30 outline-pink-300"
//             value={formData.currentPassword}
//             onChange={(e) => setFormData({...formData, currentPassword: e.target.value})}
//             required
//           />

//           <input
//             type={showPassword ? "text" : "password"}
//             placeholder="New Password"
//             className="w-full p-4 rounded-xl border border-pink-100 bg-pink-50/30 outline-pink-300"
//             value={formData.newPassword}
//             onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
//             required
//           />

//           <input
//             type={showPassword ? "text" : "password"}
//             placeholder="Confirm New Password"
//             className="w-full p-4 rounded-xl border border-pink-100 bg-pink-50/30 outline-pink-300"
//             value={formData.confirmPassword}
//             onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
//             required
//           />
//         </div>

//         <div className="flex items-center px-1">
//           <input 
//             type="checkbox" 
//             id="show-pass" 
//             className="w-4 h-4 accent-pink-600 cursor-pointer"
//             checked={showPassword}
//             onChange={() => setShowPassword(!showPassword)}
//           />
//           <label htmlFor="show-pass" className="ml-2 text-sm text-pink-700 cursor-pointer select-none">
//             Show Passwords
//           </label>
//         </div>

//         <button 
//           disabled={loading}
//           className="w-full bg-pink-600 text-white py-4 rounded-xl font-bold hover:bg-pink-700 transition disabled:opacity-50 shadow-md active:scale-95"
//         >
//           {loading ? "Updating..." : "Save New Password"}
//         </button>
//       </form>
//     </div>
//   );
// }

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