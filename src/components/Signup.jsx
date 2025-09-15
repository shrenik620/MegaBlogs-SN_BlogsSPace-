import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../store/authSlice";
import { Button, Input } from "./index.js";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import authService from "../appwrite/auth.js";

function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm();

  const create = async (data) => {
    setError("");
    try {
      const userData = await authService.createAccount(data);
      if (userData) {
        const userData = await authService.getCurrentUser();
        if (userData) dispatch(login(userData));
        navigate("/");
      }
    } catch (error) {
      setError(error.message);
    }
  };

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 relative overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-800 via-purple-900 to-pink-800 opacity-80 -z-10"></div>
      <div className="absolute inset-0 bg-black/30 -z-10"></div>

      <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl rounded-3xl bg-gray-800/90 backdrop-blur-md shadow-2xl p-8 sm:p-10 md:p-12 border border-gray-700">
        {/* Title */}
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-100 mb-2 animate-pulse">
          Create Your Account
        </h2>
        <p className="mt-2 text-center text-sm sm:text-base md:text-lg text-gray-400 mb-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-400 hover:text-indigo-200 hover:underline transition"
          >
            Sign In
          </Link>
        </p>

        {/* Error message */}
        {error && (
          <p className="text-red-500 mt-2 text-center font-medium">{error}</p>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(create)} className="mt-6 space-y-6">
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            {...register("name", { required: true })}
            className="bg-gray-700 text-black placeholder-gray-400 border-gray-600 focus:border-indigo-500 focus:ring-indigo-500"
          />
          <Input
            label="Email"
            placeholder="Enter your email"
            type="email"
            {...register("email", {
              required: true,
              validate: {
                matchPatern: (value) =>
                  /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                  "Email address must be valid",
              },
            })}
            className="bg-gray-700 text-black placeholder-gray-400 border-gray-600 focus:border-indigo-500 focus:ring-indigo-500"
          />

          {/* Password field with visibility toggle */}
          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              {...register("password", { required: true })}
              className="w-full bg-gray-700 text-black placeholder-gray-400 border-gray-600 focus:border-indigo-500 focus:ring-indigo-500 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 h-7 w-12 flex items-center justify-center 
                         bg-gray-700/60 text-gray-300 rounded-lg hover:bg-indigo-600 hover:text-white 
                         transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 
                         focus:ring-indigo-500 focus:ring-offset-1 text-sm font-medium"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          <Button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-lg 
                       transition-all duration-200 transform hover:-translate-y-1 hover:scale-105 
                       focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2
                       active:scale-95 active:bg-indigo-800"
          >
            Create Account
          </Button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
