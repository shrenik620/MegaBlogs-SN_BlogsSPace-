import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as authLogin } from "../store/authSlice";
import { Button, Input } from "./index";
import { useDispatch } from "react-redux";
import authService from "../appwrite/auth";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // 👈 added

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { register, handleSubmit, reset } = useForm();
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Reset form on mount to ensure blank inputs
  useEffect(() => {
    reset({ email: "", password: "" });
  }, [reset]);

  const login = async (data) => {
    setError("");
    setLoading(true);
    try {
      const session = await authService.login(data);

      const sessionHasError =
        !session ||
        (typeof session === "object" &&
          (session.error ||
            session.message ||
            (session.status && session.status >= 400)));

      if (sessionHasError) {
        const msg =
          (session && (session.message || session.error)) ||
          "Invalid email or password";
        setError(msg);
        setLoading(false);
        return;
      }

      const userData = await authService.getCurrentUser();
      if (userData) {
        dispatch(authLogin(userData));
        navigate("/");
      } else {
        setError("Login succeeded but failed to get user details.");
      }
    } catch (err) {
      setError(err?.message || "Login failed. Please try again.");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8 py-16 sm:py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Background glow elements */}
      <div className="absolute top-20 left-10 w-48 sm:w-72 md:w-96 h-48 sm:h-72 md:h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-60 sm:w-80 md:w-[500px] h-60 sm:h-80 md:h-[500px] bg-purple-600/10 rounded-full blur-3xl"></div>

      {/* Card */}
      <div className="relative z-10 mx-auto w-full max-w-sm sm:max-w-md md:max-w-lg bg-slate-900/80 backdrop-blur-lg shadow-xl border border-slate-700/50 rounded-2xl p-8 sm:p-10 md:p-12">
        <h2 className="text-center text-2xl sm:text-3xl font-bold mb-2 text-white">
          Sign in to your account
        </h2>
        <p className="text-center text-sm sm:text-base text-slate-400 mb-6">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="font-medium text-blue-400 hover:text-blue-300 transition-colors duration-300"
          >
            Sign Up
          </Link>
        </p>

        {error && (
          <div
            className="mb-6 p-3 bg-red-900/30 border border-red-500/30 rounded-lg"
            role="alert"
            aria-live="assertive"
          >
            <p className="text-red-400 text-center text-sm sm:text-base">
              {error}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit(login)} className="space-y-5">
          <div className="relative">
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
                onChange: () => setError(""),
              })}
              className="w-full bg-slate-800 text-black placeholder-slate-400 border border-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg px-4 py-3 transition-all"
            />
          </div>

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              {...register("password", {
                required: true,
                onChange: () => setError(""),
              })}
              className="w-full bg-slate-800 text-black placeholder-slate-400 border border-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg px-4 py-3 pr-12 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2  text-slate-400 hover:text-blue-400"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-lg shadow-lg transition-all duration-300 ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <div className="mt-6 border-t border-slate-700/50 pt-4 text-xs sm:text-sm text-slate-400 flex flex-col sm:flex-row justify-between items-center">
          <Link
            to="/forgot-password"
            className="hover:text-blue-400 transition-colors duration-300"
          >
            Forgot your password?
          </Link>
          <div className="flex items-center space-x-2 mt-3 sm:mt-0">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Secure Login</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
