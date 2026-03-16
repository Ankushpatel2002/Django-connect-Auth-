import React from "react";
import { useNavigate } from "react-router-dom";

export default function Profile({ user, setUser }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">Profile</h1>

        <div className="text-left mb-6">
          <h2 className="text-lg font-semibold text-gray-700">
            Name: <span className="font-normal">{user?.fullname}</span>
          </h2>
          <h2 className="text-lg font-semibold text-gray-700">
            Email: <span className="font-normal">{user?.email}</span>
          </h2>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("user");
            setUser(null);
            navigate("/auth");
          }}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
