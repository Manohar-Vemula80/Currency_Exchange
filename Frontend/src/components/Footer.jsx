import React from "react";
import { ArrowRight } from "lucide-react"; // for arrow icon
import { Link } from "react-router-dom";

export default function CallToAction() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16 text-center text-white">
      <h2 className="text-2xl md:text-3xl font-bold mb-3">
        Ready to Start Exchanging?
      </h2>
      <p className="mb-6 text-lg text-gray-200">
        Join thousands of users already exchanging currency safely in their local area.
      </p>
      
      <Link
        to="/currency"
       className="bg-white text-blue-600 font-medium px-6 py-3 rounded-full w-56 shadow-md flex items-center gap-2 mx-auto transition">
      Get Started Today <ArrowRight size={18} />
      </Link>
    </section>
  );
}
