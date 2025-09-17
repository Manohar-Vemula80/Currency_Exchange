// src/components/Navbar.jsx
import React, { useRef, useState, useEffect } from "react";
import { Bell, User, Search, PlusCircle, Pencil, Trash2, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  const [postedPhotos, setPostedPhotos] = useState([]);
  const fileInputRef = useRef(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("postedPhotos");
      if (saved) setPostedPhotos(JSON.parse(saved));
    } catch (e) {
      console.error("Failed to load postedPhotos:", e);
    }
  }, []);

  // Save to localStorage whenever photos change
  useEffect(() => {
    try {
      localStorage.setItem("postedPhotos", JSON.stringify(postedPhotos));
    } catch (e) {
      console.error("Failed to save postedPhotos:", e);
    }
  }, [postedPhotos]);

  return (
    <div>
      {/* Navbar */}
      <nav className="w-full bg-white shadow-sm border-b px-6 py-3 flex items-center justify-between">
        {/* Left - Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            {/* location icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5s-3 
                1.343-3 3 1.343 3 3 3z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 22s8-7.58 8-13a8 8 0 10-16 0c0 
                5.42 8 13 8 13z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold">CurrencyNear</h1>
            <p className="text-xs text-gray-500 -mt-1">Exchange Locally</p>
          </div>
        </div>

        {/* Center - Nav Links */}
        <div className="hidden md:flex items-center rounded-lg gap-6 text-sm font-medium">
          <Link
            to="/currency"
            className="flex items-center justify-center gap-2 text-gray-700 hover:text-blue-600 shadow-sm rounded-lg px-6 py-3 bg-gray-100 w-80"
          >
            <Search size={18} />
            <span>Browse</span>
          </Link>
        </div>

        {/* Right - Cart + Profile */}
        <div className="flex items-center gap-6">
          {/* Cart */}
          <Link
            to="/order"
            className="flex items-center gap-1 text-gray-700 hover:text-blue-600 relative"
          >
            <ShoppingCart size={18} />
            <span className="hidden md:inline">Cart</span>
            {/* Example badge (optional) */}
            {/* <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-1.5">
              3
            </span> */}
          </Link>

          {/* Profile */}
          <Link
            to="/profile"
            className="flex items-center gap-1 text-gray-700 hover:text-blue-600"
          >
            <User size={18} />
            Profile
          </Link>
        </div>
      </nav>
    </div>
  );
}
