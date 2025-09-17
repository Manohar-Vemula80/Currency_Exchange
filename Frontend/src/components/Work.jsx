import React from "react";
import { MapPin, ShieldCheck, TrendingUp, Users } from "lucide-react"; // using lucide-react icons

const features = [
  {
    icon: <MapPin size={32} className="text-white" />,
    title: "Find Nearby Sellers",
    desc: "Discover currency sellers in your immediate area with precise location matching.",
  },
  {
    icon: <ShieldCheck size={32} className="text-white" />,
    title: "Secure Transactions",
    desc: "Verified users, rating system, and secure communication for safe exchanges.",
  },
  {
    icon: <TrendingUp size={32} className="text-white" />,
    title: "Real-time Rates",
    desc: "Live exchange rates updated every minute for fair and transparent pricing.",
  },
  {
    icon: <Users size={32} className="text-white" />,
    title: "Trusted Community",
    desc: "Connect with verified local currency exchangers in your neighborhood.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          How CurrencyNear Works
        </h2>
        <p className="text-gray-600 mb-10">
          Simple, secure, and local currency exchange made easy
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div key={index} className="text-center">
              {/* Icon Box */}
              <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 shadow-md">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
