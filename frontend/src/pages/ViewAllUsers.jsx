import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ViewAllUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // API Integration
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token'); // Get your JWT token
        const response = await axios.get('http://localhost:5000/api/viewallusers', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (response.data.success) {
          setUsers(response.data.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Error fetching users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Filter logic for the search button/input
  const filteredUsers = users.filter(user => 
    user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">User Directory</h1>
        <p className="text-gray-500">Manage and view all registered accounts.</p>
      </div>

      {/* Search Section: Middle-Left Position */}
      <div className="flex justify-start mb-6">
        <div className="relative w-full max-w-sm">
          <input
            type="text"
            placeholder="Search users..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="absolute left-3 top-2.5 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Main Table Section */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {error && <div className="p-4 bg-red-100 text-red-700">{error}</div>}
        
        <table className="min-w-full leading-normal">
          <thead>
            <tr className="bg-gray-100 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Phone Number</th>
              <th className="px-5 py-3">Address</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.user_id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-5 text-sm">
                    <p className="text-gray-900 font-medium">{user.username || "N/A"}</p>
                  </td>
                  <td className="px-5 py-5 text-sm">
                    <p className="text-gray-600">{user.email}</p>
                  </td>
                  <td className="px-5 py-5 text-sm">
                    <p className="text-gray-600">{user.phoneNumber || "---"}</p>
                  </td>
                  <td className="px-5 py-5 text-sm">
                    <p className="text-gray-600">{user.address || "No address"}</p>
                  </td>
                  <td className="px-5 py-5 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      user.is_active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}>
                      {user.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-5 py-10 text-center text-gray-400 italic">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewAllUsers;