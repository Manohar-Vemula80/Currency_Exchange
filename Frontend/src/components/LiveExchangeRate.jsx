import React from "react";

const exchangeRates = [
  { currency: "USD", rate: "₹83.50", change: "+0.2%", changeType: "up" },
  { currency: "EUR", rate: "₹90.25", change: "+0.5%", changeType: "up" },
  { currency: "GBP", rate: "₹105.75", change: "-0.1%", changeType: "down" },
  { currency: "AED", rate: "₹22.75", change: "+0.3%", changeType: "up" },
];

export default function ExchangeRates() {
  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4">Live Exchange Rates</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {exchangeRates.map((item, index) => (
          <div
            key={index}
            className="bg-gray-50 p-4 rounded-lg shadow-sm text-center"
          >
            <h3 className="text-md font-medium text-gray-700">{item.currency}</h3>
            <p className="text-xl font-bold text-green-600 mt-2">{item.rate}</p>
            <p
              className={`mt-1 text-sm font-medium ${
                item.changeType === "up" ? "text-green-500" : "text-red-500"
              }`}
            >
              {item.change}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
