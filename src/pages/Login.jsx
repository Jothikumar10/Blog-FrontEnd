
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  BookOpen,
  Sparkles,
  Loader2,
} from "lucide-react";

import { loginUser } from "../api/authService";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || "/";

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
  };

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const response = await loginUser({
        email: formData.email.trim(),
        password: formData.password,
      });

      if (response.success && response.token) {
        // Save authentication details
        localStorage.setItem("token", response.token);
        localStorage.setItem(
          "user",
          JSON.stringify(response.user)
        );

        // Notify Navbar about login
        window.dispatchEvent(new Event("auth-changed"));

        setSuccess("Login successful! Redirecting...");

        // Redirect after successful login
        setTimeout(() => {
          navigate(redirectTo, { replace: true });
        }, 800);
      } else {
        setError(response.message || "Login failed.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-5 py-12">

      <div className="grid w-full max-w-6xl overflow-hidden rounded-[30px] bg-white shadow-xl shadow-gray-200/60 md:grid-cols-2">

        {/* Left Side */}
        <div className="relative hidden overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 p-12 text-white md:flex md:flex-col md:justify-between">

          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-orange-300/20 blur-3xl" />

          <Link to="/" className="relative flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-orange-600">
              <BookOpen size={25} />
            </div>

            <span className="text-2xl font-black">
              BlogSphere
            </span>
          </Link>

          <div className="relative">
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <Sparkles size={28} />
            </div>

            <h1 className="text-5xl font-extrabold leading-tight">
              Welcome
              <br />
              Back to
              <br />
              <span className="text-orange-100">
                Your World.
              </span>
            </h1>

            <p className="mt-6 max-w-sm leading-8 text-orange-50">
              Your next great idea starts here. Sign in and continue
              discovering stories, sharing knowledge, and inspiring others.
            </p>
          </div>

          <p className="relative text-sm text-orange-100">
            © 2026 BlogSphere. Stories that connect.
          </p>
        </div>

        {/* Right Side */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-16">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <Link to="/" className="mb-10 flex items-center gap-2 md:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
                <BookOpen size={22} />
              </div>

              <span className="text-xl font-black">
                Blog<span className="text-orange-500">Sphere</span>
              </span>
            </Link>

            {/* Heading */}
            <div className="mb-9">
              <span className="text-sm font-bold uppercase tracking-[2px] text-orange-500">
                Welcome Back
              </span>

              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-900">
                Sign in
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Enter your details to access your BlogSphere account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Error Message */}
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-600">
                  {success}
                </div>
              )}

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-orange-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-50">

                  <Mail size={19} className="text-gray-400" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    className="w-full bg-transparent py-4 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-semibold text-gray-700">
                    Password
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      setError("Password reset is not available yet.")
                    }
                    className="text-xs font-semibold text-orange-600 hover:text-orange-700"
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-orange-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-50">

                  <Lock size={19} className="text-gray-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
                    className="w-full bg-transparent py-4 text-sm outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-gray-700"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="h-4 w-4 accent-orange-500"
                  />

                  Remember me
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-black py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:bg-black"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight
                      size={18}
                      className="transition group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>

            </form>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-200" />

              <span className="text-xs font-medium text-gray-400">
                NEW TO BLOGSPHERE?
              </span>

              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* Register Link */}
            <p className="text-center text-sm text-gray-600">
              Don't have an account?{" "}

              <Link
                to="/register"
                className="font-bold text-orange-600 hover:text-orange-700"
              >
                Create account
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
