import React, { useState,useEffect} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getProfileApi, updateProfileApi } from "../services/api";
import toast from "react-hot-toast";

const EditProfile = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const initialData = location.state?.initialData;

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phoneNumber: "",
    address: "",
    dob: "",
    gender: "",
  });

    useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }

    const fetchProfile = async () => {
      try {
        const { data } = await getProfileApi();
        setFormData(data);
      } catch (error) {
        toast.error("Failed to load profile");
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async () => {
    try {
      await updateProfileApi(formData);
      toast.success("Profile updated successfully!");
      navigate("/profile");
    } catch (error) {
      console.error(error);
      const msg =
        error.response?.data?.message || "Failed to update profile";
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden">

        <div className="bg-gradient-to-r from-pink-400 to-purple-400 p-6 text-white">
          <h2 className="text-xl font-bold">Edit Personal Information</h2>
          <p className="text-sm opacity-90">Update your details</p>
        </div>

        <div className="p-6 space-y-4">
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full border rounded-xl px-4 py-3"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full border rounded-xl px-4 py-3"
          />

          <input
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full border rounded-xl px-4 py-3"
          />

           <input
            type="date"
             name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 text-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-400"
          >
            <option value="">
              Select Gender
            </option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <input
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Address"
            className="w-full border rounded-xl px-4 py-3"
          />
        </div>

        <div className="p-6 flex gap-4">
          <button
           onClick={() => navigate("/profile")}
           className="w-1/2 border rounded-xl py-3">
            Cancel
          </button>

          <button 
          onClick={handleSave}
          className="w-1/2 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-xl py-3">
            Save Changes
          </button>
        </div>

      </div>
    </div>
  );
};

export default EditProfile;
