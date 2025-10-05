import React, { useState } from "react";
import PropTypes from "prop-types";
import { Link, useLocation } from "react-router-dom";
import { FaUserCircle, FaBars, FaTimes, FaSearch } from "react-icons/fa";
import Avatar from "./Avatar";
import Dropdown from "./Dropdown";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/experts", label: "Find Experts" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/success-stories", label: "Success Stories" },
  { to: "/dashboard", label: "Dashboard" },
];

function Navigation({ user }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const userMenu = [
    { label: "My Dashboard", to: "/dashboard" },
    { label: "Account Settings", to: "/account" },
    { label: "Billing History", to: "/billing" },
    { label: "Help Center", to: "/help" },
    { label: "Sign Out", to: "/logout" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-3"
            onClick={() => setMobileOpen(false)}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-md">
              <FaUserCircle className="text-xl text-white" />
            </div>
            <span className="text-xl sm:text-2xl font-semibold text-slate-800">
              ExpertConnect
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-2 flex-1 justify-center">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  location.pathname === link.to
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {link.label}
                {location.pathname === link.to && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute inset-0 bg-blue-50 rounded-lg -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Section (Desktop) */}
          <div className="hidden lg:flex items-center gap-5">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
              aria-label="Search"
            >
              <FaSearch className="text-lg" />
            </button>

            {/* User Menu */}
            {user ? (
              <Dropdown
                trigger={
                  <div className="flex items-center gap-3 p-1 rounded-lg hover:bg-slate-100 transition cursor-pointer">
                    <Avatar 
                      src={user.avatar} 
                      name={user.name} 
                      size="sm" 
                      className="border border-slate-200"
                    />
                    <span className="text-sm font-medium text-slate-700">
                      {user.name}
                    </span>
                  </div>
                }
                align="right"
              >
                <div className="py-2">
                  <div className="px-4 py-2 border-b border-slate-100 mb-2">
                    <p className="font-medium text-slate-900">{user.name}</p>
                    <p className="text-sm text-slate-500">{user.email}</p>
                  </div>
                  {userMenu.map((item, index) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      className={`block px-4 py-2 text-sm rounded-lg transition-colors ${
                        index === userMenu.length - 1 
                          ? "text-rose-600 hover:bg-rose-50" 
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </Dropdown>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-medium rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 rounded-lg transition"
              aria-label="Search"
            >
              <FaSearch className="text-lg" />
            </button>
            <button
              className="p-2 text-slate-600 hover:text-slate-900 rounded-lg transition"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <FaBars className="text-xl" />
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden pb-4"
            >
              <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-md">
                {React.createElement(
                  require("../../features/search/components/SearchBar.jsx").default,
                  { placeholder: "Search experts, topics...", autoFocus: true }
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed right-0 top-0 h-full w-72 bg-white shadow-2xl z-50 flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                    <FaUserCircle className="text-lg text-white" />
                  </div>
                  <span className="text-lg font-semibold text-slate-800">Menu</span>
                </div>
                <button
                  className="p-2 text-slate-400 hover:text-slate-700 rounded-lg transition"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>

              {/* Links */}
              <nav className="flex-1 p-6 space-y-2">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`block px-4 py-3 text-base font-medium rounded-lg transition ${
                      location.pathname === link.to
                        ? "text-blue-600 bg-blue-50"
                        : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Mobile User Section */}
              <div className="p-6 border-t border-slate-100">
                {user ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <Avatar src={user.avatar} name={user.name} size="sm" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 truncate">{user.name}</p>
                        <p className="text-sm text-slate-500 truncate">{user.email}</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      {userMenu.slice(0, -1).map((item) => (
                        <Link
                          key={item.label}
                          to={item.to}
                          className="block px-3 py-2 text-sm rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition"
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                      <Link
                        to={userMenu[userMenu.length - 1].to}
                        className="block px-3 py-2 text-sm rounded-lg text-rose-600 hover:bg-rose-50 transition"
                        onClick={() => setMobileOpen(false)}
                      >
                        {userMenu[userMenu.length - 1].label}
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link
                      to="/login"
                      className="block w-full px-4 py-3 text-center font-medium text-slate-700 border border-slate-200 rounded-lg hover:text-slate-900 hover:border-slate-300 transition"
                      onClick={() => setMobileOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/signup"
                      className="block w-full px-4 py-3 text-center font-medium text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg shadow-md hover:shadow-lg transition"
                      onClick={() => setMobileOpen(false)}
                    >
                      Get Started Free
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

Navigation.propTypes = {
  user: PropTypes.shape({
    avatar: PropTypes.string,
    name: PropTypes.string,
    email: PropTypes.string,
  }),
};

export default Navigation;
