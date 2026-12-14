import { useState, useEffect } from "react";
import { motion } from "framer-motion";
// import { Trash2 } from "lucide-react";
// import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

export default function ProductPage() {
  const [search, setSearch] = useState("");
  const [photos, setPhotos] = useState([]);
  const navigate = useNavigate();

  // ✅ Fetch currencies from backend on page load
  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${API_URL}/api/currencies`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        // format photos same as PostPage
        const loaded = res.data.map((c) => ({
          id: c._id,
          src: `${API_URL}${c.photo}`,
          currency: c.currency,
          rate: c.rateInINR,
          quantity: c.amount,
          total: c.amount * c.rateInINR,
        }));

        setPhotos(loaded);
      } catch (err) {
        console.error("❌ Error fetching currencies:", err);
      }
    };

    fetchCurrencies();
  }, []);

  // ✅ Search filter
  const filteredPhotos = photos.filter((photo) =>
    photo.currency.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative w-screen h-screen bg-gray-200 overflow-hidden">
      {/* Search bar */}
      <div className="p-4">
        <input
          type="text"
          placeholder="Search currency..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded w-full"
        />
      </div>

      {/* Posted Photos */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-3 text-gray-700 ">
          Posted Currency Photos
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 px-4">
          {filteredPhotos.map((photo) => (
            <motion.div
              key={photo.id}
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              {/* Currency Image */}
              <img
                src={photo.src}
                alt={photo.currency}
                onClick={() => navigate(`/currency/${photo.id}`)}
                className="rounded-lg shadow-lg w-full h-60 object-cover"
              />

              {/* Details at bottom-left */}
              <div className="absolute bottom-2 left-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
                <p>{photo.currency}</p>
                <p className="text-sm">Rate: ₹{photo.rate}</p>
                <p className="text-sm">Quantity: {photo.quantity}</p>
                <p className="text-green-400 font-bold">Total: ₹{photo.total}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
