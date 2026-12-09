
import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { motion, AnimatePresence } from "framer-motion";

import {
  Search,
  Plus,
  Menu,
  X,
  PenLine,
  ArrowUpRight,
  LogIn,
  UserPlus,
  LogOut,
} from "lucide-react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("token"))
  );

  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => setMobileMenuOpen(false);

  // Check login status whenever the route changes
  useEffect(() => {
    const updateAuthStatus = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("token")));
    };

    updateAuthStatus();

    window.addEventListener("storage", updateAuthStatus);
    window.addEventListener("auth-changed", updateAuthStatus);

    return () => {
      window.removeEventListener("storage", updateAuthStatus);
      window.removeEventListener("auth-changed", updateAuthStatus);
    };
  }, [location.pathname]);

  // Logout functionality
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLoggedIn(false);
    closeMenu();

    window.dispatchEvent(new Event("auth-changed"));

    navigate("/login", { replace: true });
  };

  // Scroll to latest blogs
  const scrollToLatest = () => {
    const latestSection = document.getElementById("latest");

    if (latestSection) {
      latestSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Explore functionality
  const handleExplore = () => {
    closeMenu();

    if (location.pathname === "/") {
      scrollToLatest();
    } else {
      navigate("/#latest");
    }
  };

  // Handle navigation to latest blogs
  useEffect(() => {
    if (location.pathname === "/" && location.hash === "#latest") {
      const timer = window.setTimeout(scrollToLatest, 300);
      return () => window.clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  // Close menu when route changes
  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  const linkClass = ({ isActive }) =>
    `relative rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "bg-white text-orange-600 shadow-sm"
        : "text-gray-500 hover:bg-white/70 hover:text-gray-950"
    }`;

  return (
    <>
      {/* Floating Navbar */}
      <motion.header
        initial={{ opacity: 0, y: -35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed left-0 right-0 top-4 z-50 px-4 sm:top-5 md:px-8"
      >
        <nav className="relative mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/80 bg-white/75 px-4 py-3 shadow-[0_15px_50px_rgba(0,0,0,0.08)] backdrop-blur-2xl transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] md:rounded-full md:px-6">

          {/* Soft background glow */}
          <div className="pointer-events-none absolute -left-10 -top-10 -z-10 h-28 w-28 rounded-full bg-orange-300/20 blur-3xl" />

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group relative flex shrink-0 items-center gap-2.5"
          >
            <motion.div
              whileHover={{
                rotateY: 15,
                rotateX: -10,
                rotateZ: -7,
                scale: 1.08,
              }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-gray-950 to-gray-700 shadow-lg shadow-black/20 transition-colors duration-300 group-hover:from-orange-500 group-hover:to-orange-600"
              style={{ perspective: 500 }}
            >
              <span className="relative z-10 text-2xl font-black text-white">
                B
              </span>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -bottom-3 -right-3 h-8 w-8 rounded-full border-[5px] border-orange-500/80"
              />
            </motion.div>

            <div>
              <h1 className="text-[21px] font-black tracking-tight text-gray-950 sm:text-[23px]">
                Blog<span className="text-orange-500">Sphere</span>
              </h1>

              <p className="-mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-gray-400">
                Stories that connect
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 rounded-full bg-gray-100/80 p-1.5 lg:flex">

            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>

            <button
              type="button"
              onClick={handleExplore}
              className="rounded-full px-4 py-2.5 text-sm font-semibold text-gray-500 transition-all duration-300 hover:bg-white/70 hover:text-orange-600"
            >
              Explore
            </button>

            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>

          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2 lg:flex">

            {/* Search */}
            <motion.button
              whileHover={{ scale: 1.08, rotate: -5 }}
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={handleExplore}
              aria-label="Explore blogs"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200/80 bg-white/70 text-gray-600 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
            >
              <Search size={18} />
            </motion.button>

            {/* Login and Register / Logout */}
            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-orange-50 hover:text-orange-600"
                >
                  <LogIn size={16} />
                  Login
                </Link>

                <motion.div
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link
                    to="/register"
                    className="flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50/70 px-5 py-3 text-sm font-semibold text-orange-600 transition duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white hover:shadow-lg hover:shadow-orange-500/20"
                  >
                    <UserPlus size={16} />
                    Sign Up
                  </Link>
                </motion.div>
              </>
            ) : (
              <motion.button
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition duration-300 hover:border-red-500 hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-500/20"
              >
                <LogOut size={16} />
                Logout
              </motion.button>
            )}

            {/* Write Blog */}
            <motion.div
              whileHover={{ y: -3, scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                to="/create"
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-gray-950 to-gray-800 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/15 transition duration-300 hover:from-orange-500 hover:to-orange-600 hover:shadow-orange-500/25"
              >
                <PenLine size={16} />
                Write a blog

                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>

          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">

            <Link
              to="/create"
              aria-label="Write a blog"
              onClick={closeMenu}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-lg shadow-orange-500/25 transition hover:scale-105"
            >
              <Plus size={21} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-800 transition hover:bg-orange-50 hover:text-orange-600"
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={23} />}
            </button>

          </div>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.12)] backdrop-blur-2xl lg:hidden"
            >
              <div className="space-y-2">

                <NavLink
                  to="/"
                  end
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                      isActive
                        ? "bg-orange-50 text-orange-600"
                        : "text-gray-600 hover:bg-gray-50"
                    }`
                  }
                >
                  Home
                  <ArrowUpRight size={16} />
                </NavLink>

                <button
                  type="button"
                  onClick={handleExplore}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold text-gray-600 transition hover:bg-orange-50 hover:text-orange-600"
                >
                  Explore
                  <ArrowUpRight size={16} />
                </button>

                <NavLink
                  to="/about"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                      isActive
                        ? "bg-orange-50 text-orange-600"
                        : "text-gray-600 hover:bg-gray-50"
                    }`
                  }
                >
                  About
                  <ArrowUpRight size={16} />
                </NavLink>

                <div className="my-3 border-t border-gray-100" />

                {/* Mobile Login / Register / Logout */}
                {!isLoggedIn ? (
                  <>
                    <Link
                      to="/login"
                      onClick={closeMenu}
                      className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-gray-600 transition hover:bg-orange-50 hover:text-orange-600"
                    >
                      <LogIn size={18} />
                      Login
                    </Link>

                    <Link
                      to="/register"
                      onClick={closeMenu}
                      className="flex items-center gap-3 rounded-xl bg-orange-50 px-4 py-3.5 text-sm font-semibold text-orange-600 transition hover:bg-orange-100"
                    >
                      <UserPlus size={18} />
                      Create Account
                    </Link>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl bg-red-50 px-4 py-3.5 text-sm font-semibold text-red-600 transition hover:bg-red-500 hover:text-white"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                )}

                {/* Write Blog */}
                <Link
                  to="/create"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gray-950 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-500"
                >
                  <PenLine size={17} />
                  Write a Blog
                  <ArrowUpRight size={16} />
                </Link>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Space for fixed navbar */}
      <div className="h-28" />
    </>
  );
};

export default Navbar;
