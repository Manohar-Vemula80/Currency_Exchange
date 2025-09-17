// src/pages/LandingPage.jsx
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left - Text */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="max-w-xl space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Exchange <span className="text-blue-600">Currency</span> Near You
          </h1>
          <p className="text-lg text-gray-600">
            Buy and sell foreign currency locally at the best rates. 
            Post your currency and connect with nearby users instantly.
          </p>

          <div className="flex gap-4">
            <motion.a
              href="/currency"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg flex items-center gap-2"
            >
              Browse Listings <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="/post"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border border-blue-600 text-blue-600 rounded-xl flex items-center gap-2"
            >
              Post Currency
            </motion.a>
          </div>
        </motion.div>

        {/* Right - Illustration / Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-12 md:mt-0"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/2331/2331930.png"
            alt="Currency Illustration"
            className="w-80 md:w-[28rem] drop-shadow-lg"
          />
        </motion.div>
      </div>

      {/* Floating shapes for background effect */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute top-20 right-20 w-16 h-16 bg-blue-300/30 rounded-full blur-2xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
        className="absolute bottom-32 left-24 w-24 h-24 bg-purple-300/30 rounded-full blur-2xl"
      />
    </div>
  );
}
