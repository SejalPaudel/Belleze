import React, { useState,useEffect} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getProfileApi, updateProfileApi } from "../services/api";
import toast from "react-hot-toast";
import HeaderCard from "../component/dashboard/HeaderCard";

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
      toast.error(
        error.response?.data?.message || "Failed to update profile"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6">

        <div className="md:w-1/4">
          <HeaderCard />
        </div>

        <div className="md:w-3/4 space-y-6">
          <div className="bg-gradient-to-r from-pink-400 to-purple-400 rounded-2xl p-8 text-white">
            <h1 className="text-3xl font-bold">Edit Personal Information</h1>
            <p className="opacity-90">Update your details</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-semibold">Personal Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="text-gray-500 text-sm mb-1 block">
                  👤 Username
                </label>
                <input
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-gray-500 text-sm mb-1 block">
                  📧 Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-gray-500 text-sm mb-1 block">
                  📞 Phone Number
                </label>
                <input
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-gray-500 text-sm mb-1 block">
                  🎂 Date of Birth
                </label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-gray-500 text-sm mb-1 block">
                  ⚧ Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-gray-500 text-sm mb-1 block">
                  📍 Address
                </label>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-10">
              <button
                onClick={() => navigate("/profile")}
                className="flex-1 border border-gray-300 rounded-xl py-3 hover:bg-gray-50 transition"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="flex-1 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-xl py-3 hover:brightness-110 transition"
              >
                Save Changes
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
