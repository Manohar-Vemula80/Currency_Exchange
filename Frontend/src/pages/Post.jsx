import { useState, useEffect } from "react";
import { PlusCircle, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";

export default function PostPage() {
  const [photos, setPhotos] = useState([]);
  const [currencyName, setCurrencyName] = useState("");
  const [rate, setRate] = useState("");
  const [quantity, setQuantity] = useState("");

  // ✅ Fetch currencies from backend on page load
useEffect(() => {
  const fetchMyCurrencies = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/currencies/my", {
        headers: { Authorization: `Bearer ${token}` },
      });

      // ✅ Use "c" instead of "res"
      const loaded = res.data.map((c) => ({
        id: c._id,
        src: `http://localhost:5000${c.photo}`,
        currency: c.currency,
        rate: c.rateInINR,
        quantity: c.amount,
        total: c.amount * c.rateInINR,
      }));

      setPhotos(loaded);
    } catch (err) {
      console.error("❌ Error fetching my currencies:", err);
    }
  };

  fetchMyCurrencies();
}, []);


  // ✅ Handle photo upload
  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!currencyName.trim()) return alert("Please enter a currency name!");
    if (!rate || isNaN(rate) || Number(rate) <= 0)
      return alert("Please enter a valid rate!");
    if (!quantity || isNaN(quantity) || Number(quantity) <= 0)
      return alert("Please enter a valid quantity!");

    try {
      const formData = new FormData();
      formData.append("currency", currencyName);
      formData.append("rateInINR", rate);
      formData.append("amount", quantity);
      formData.append("photo", file);

      const token = localStorage.getItem("token");
      const res = await axios.post("http://localhost:5000/api/currencies", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      const posted = res.data.currency;
      const total = posted.amount * posted.rateInINR;

      setPhotos((prev) => [
        ...prev,
        {
          id: posted._id,
          src: `http://localhost:5000${posted.photo}`,
          currency: posted.currency,
          rate: posted.rateInINR,
          quantity: posted.amount,
          total,
        },
      ]);

      setCurrencyName("");
      setRate("");
      setQuantity("");
      alert("✅ Currency posted successfully!");
    } catch (err) {
      console.error("❌ Error posting currency:", err);
      alert(err.response?.data?.message || "Failed to post currency");
    }
  };

  // ✅ Handle delete
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/currencies/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPhotos(photos.filter((p) => p.id !== id));
    } catch (err) {
      console.error("❌ Delete error:", err);
      alert("Failed to delete currency");
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Inputs */}
      <div className="flex flex-col md:flex-row items-center gap-2">
        <input
          type="text"
          placeholder="Currency name"
          value={currencyName}
          onChange={(e) => setCurrencyName(e.target.value)}
          className="border px-3 py-2 rounded"
        />
        <input
          type="number"
          placeholder="Rate"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          className="border px-3 py-2 rounded"
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="border px-3 py-2 rounded"
        />
        <label className="flex items-center gap-1 bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-lg shadow hover:opacity-90 cursor-pointer">
          <PlusCircle size={16} />
          Post Currency
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Posted Photos */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-3 text-gray-700">
          Posted Currency Photos
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 px-4 gap-4">
          {photos.map((photo) => (
            <motion.div key={photo.id} whileHover={{ scale: 1.05 }} className="relative ">
              <img
                src={photo.src}
                alt={photo.currency}
                className=" rounded-lg shadow-lg w-full h-60 object-cover"
              />
              <div className="absolute bottom-2 left-2 bg-black bg-opacity-60  text-white text-xs px-2 py-1 rounded">
                <p>{photo.currency}</p>
                <p className="text-sm">Rate: ₹{photo.rate}</p>
                <p className="text-sm">Quantity: {photo.quantity}</p>
                <p className="text-green-400 font-bold">Total: ₹{photo.total}</p>
              </div>
              <button
                onClick={() => handleDelete(photo.id)}
                className="absolute top-2 right-2 bg-white rounded-full p-1 shadow text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
