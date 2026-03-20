
import React, { useState } from "react";

function CreateStationAdmin() {
  const [adminName, setAdminName] = useState("");
  const [email, setEmail] = useState("");
  const [assignedStation, setAssignedStation] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();


    if (!adminName || !email || !assignedStation) {
      setError("Please fill in all fields.");
      setSuccess("");
      return;
    }

    
    console.log("Creating Station Admin:", { adminName, email, assignedStation });
    setError("");
    setSuccess(`Station Admin "${adminName}" created successfully!`);
    setAdminName("");
    setEmail("");
    setAssignedStation("");
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-8 mt-6">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-900">
        Create Station Admin
      </h2>

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
      )}
      {success && (
        <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div>
          <label className="block font-semibold mb-1">Admin Name</label>
          <input
            type="text"
            value={adminName}
            onChange={(e) => setAdminName(e.target.value)}
            placeholder="Enter admin name"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-semibold mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter admin email"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Assigned Station */}
        <div>
          <label className="block font-semibold mb-1">Assigned Police Station</label>
          <input
            type="text"
            value={assignedStation}
            onChange={(e) => setAssignedStation(e.target.value)}
            placeholder="Enter assigned station name"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Create Admin
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateStationAdmin;