import React, { useState } from "react";
import { useDispatch } from "react-redux";
import authService from "../../appwrite/auth";
import { logout } from "../../store/authSlice";

function LogoutBtn() {
  const dispatch = useDispatch();
  const [showMessage, setShowMessage] = useState(false);

  const logoutHandler = () => {
    authService.logout().then(() => {
      dispatch(logout());

      // Show notification
      setShowMessage(true);

      // Hide after 2.5 seconds
      setTimeout(() => setShowMessage(false), 2500);
    });
  };

  return (
    <>
      <button
        onClick={logoutHandler}
        className="px-5 py-2 rounded-md text-white font-medium shadow-md hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:outline-none transition-all duration-200"
      >
        Logout
      </button>

      {/* Fixed notification popup */}
      {showMessage && (
        <div className="fixed top-5 right-5 z-50 px-6 py-3 bg-green-600 text-white rounded-lg shadow-lg border border-green-400 animate-slide-in">
          ✅ Logged out successfully
        </div>
      )}
    </>
  );
}

export default LogoutBtn;
