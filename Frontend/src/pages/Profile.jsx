import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { LogOut } from "lucide-react";
import { API_URL } from "../config";

export default function Profile() {
  const defaultPhoto =
    "data:image/jpeg;base64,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"; // fallback profile photo

  const [user, setUser] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    photo: defaultPhoto,
  });

  const [sellingCurrencies, setSellingCurrencies] = useState([]);

  // ✅ Fetch logged-in user details
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get(`${API_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const u = res.data;
        setUser({
          name: u.fullName,
          email: u.email,
          address: u.address,
          phone: u.phone,
          photo: u.photo ? `${API_URL}${u.photo}` : defaultPhoto,
        });
      })
      .catch((err) => console.error("❌ Error fetching user:", err));
  }, []);

  // ✅ Fetch selling currencies (from backend)
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get(`${API_URL}/api/currencies/my`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const formatted = res.data.map((c) => ({
          id: c._id,
          currency: c.currency,
          rate: Number(c.rateInINR) || 0,
          quantity: Number(c.amount) || 0,
          total: (Number(c.amount) || 0) * (Number(c.rateInINR) || 0),
        }));
        setSellingCurrencies(formatted);
      })
      .catch((err) =>
        console.error("❌ Error fetching selling currencies:", err)
      );
  }, []);

  return (
    <div 
     style={{
      backgroundImage:"url('data:image/jpeg;base64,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')"
    }}
    className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-500 p-6 flex justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-4xl">
        {/* ✅ User Info */}
        <div className="flex items-center space-x-6 mb-8">
          <img
            src={user.photo}
            alt="Profile"
            className="w-24 h-24 rounded-full border-4 border-indigo-500"
          />
          <div>
            <h2 className="text-2xl font-bold">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-gray-600">{user.phone}</p>
            <p className="text-gray-600">{user.address}</p>
          </div>
        </div>

        {/* ✅ Selling Currencies Table */}
        <h3 className="text-xl font-semibold mb-3 text-gray-700">
          Selling Currency Details
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 rounded-lg">
            <thead>
              <tr className="bg-indigo-100">
                <th className="border border-gray-200 px-4 py-2 text-left">
                  Currency
                </th>
                <th className="border border-gray-200 px-4 py-2 text-left">
                  Quantity
                </th>
                <th className="border border-gray-200 px-4 py-2 text-left">
                  Rate (₹)
                </th>
                <th className="border border-gray-200 px-4 py-2 text-left">
                  Total (₹)
                </th>
              </tr>
            </thead>
            <tbody>
              {sellingCurrencies.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center text-gray-500 py-4"
                  >
                    No currencies posted yet
                  </td>
                </tr>
              ) : (
                sellingCurrencies.map((c) => (
                  <motion.tr
                    key={c.id}
                    whileHover={{ scale: 1.02 }}
                    className="hover:bg-gray-50"
                  >
                    <td className="border border-gray-200 px-4 py-2">
                      {c.currency}
                    </td>
                    <td className="border border-gray-200 px-4 py-2">
                      {c.quantity}
                    </td>
                    <td className="border border-gray-200 px-4 py-2">
                      ₹{c.rate}
                    </td>
                    <td className="border border-gray-200 px-4 py-2 font-semibold">
                      ₹{c.total}
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ✅ Logout Button */}
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="fixed bottom-10 right-10 bg-red-500 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-lg hover:bg-red-600"
        >
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
}
