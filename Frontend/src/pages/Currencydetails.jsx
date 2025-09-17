import { MapPin, Minus, Plus } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function CurrencyDetail() {
  const { id } = useParams();
  const [currency, setCurrency] = useState(null);
  const [allCurrencies, setAllCurrencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedQuantity, setSelectedQuantity] = useState(0);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const defaultPhoto =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const currencyRes = await axios.get(
          `http://localhost:5000/api/currencies/${id}`
        );
        setCurrency(currencyRes.data);
        setSelectedQuantity(currencyRes.data.amount > 0 ? 1 : 0); // start with 1 if available
        const allRes = await axios.get("http://localhost:5000/api/currencies");
        setAllCurrencies(allRes.data);
      } catch (err) {
        console.error("❌ Error fetching data:", err);
        setError(
          err.response?.data?.message || err.message || "Failed to load details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // ✅ Quantity Handlers
  const handleDecrease = () => {
    setSelectedQuantity((prev) => Math.max(0, prev - 1));
  };

  const handleIncrease = () => {
    if (currency) {
      setSelectedQuantity((prev) => Math.min(currency.amount, prev + 1));
    }
  };

  // ✅ Booking
  const [isBooked, setIsBooked] = useState(false);

  const handleBookCurrency = async () => {
    try {
      if (selectedQuantity <= 0) {
        alert("⚠️ Please select at least 1 quantity to book!");
        return;
      }

      const payload = {
        currency: currency?._id,
        amount: selectedQuantity, // ✅ only selected qty
        posterId: currency?.userId?._id,
        rateInINR: currency?.rateInINR || 1,
      };

      await axios.post("http://localhost:5000/api/bookings/book", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      await axios.post(
        "http://localhost:5000/api/email/send-booking-email",
        {
          to: currency?.userId?.email,
          currency: currency?.currency,
          amount: selectedQuantity,
          rateInINR: currency?.rateInINR,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      navigate("/order");
      alert("Booking successful! Email sent to the poster ✅");
      setIsBooked(true);
    } catch (error) {
      console.error("❌ Booking error:", error);
      alert("Booking failed!");
    }
  };

  if (loading) return <p className="text-center mt-10">⏳ Loading…</p>;
  if (error)
    return <p className="text-center mt-10 text-red-500">{error}</p>;

  const postedBy = currency?.userId;

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-lg w-full">
        {/* ✅ Posted User Info */}
        <div className="flex items-center gap-3">
          <img
            src={
              postedBy?.photo
                ? `http://localhost:5000${postedBy.photo}`
                : defaultPhoto
            }
            alt={postedBy?.fullName || "User"}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <h2 className="text-xl font-semibold">
              {postedBy?.fullName || "Unknown User"}
            </h2>
            <p className="text-gray-500 flex items-center gap-1">
              <MapPin size={16} /> {postedBy?.address || "No address"}
            </p>
            <p className="text-gray-500 text-sm">
              📧 {postedBy?.email || "No email"}
            </p>
          </div>
        </div>

        {/* ✅ Currency Info */}
        <div className="mt-4">
          <img
            src={
              currency?.photo
                ? `http://localhost:5000${currency.photo}`
                : "https://via.placeholder.com/250"
            }
            alt={currency?.currency || "Currency"}
            className="w-full h-40 object-contain mb-4 rounded-lg"
          />
          <h3 className="text-2xl font-bold">{currency?.currency}</h3>
          <p className="text-gray-600">
            Phone: {currency?.userId?.phone || "--"}
          </p>

          {/* ✅ Separate details with qty control */}
          <div className="mt-3 bg-gray-50 p-3 rounded-lg shadow-sm">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Rate:</span> ₹
              {currency?.rateInINR || "--"}
            </p>

            <div className="flex items-center gap-3 mt-2">
              <span className="font-semibold text-sm">Quantity:</span>
              <button
                onClick={handleDecrease}
                className="bg-gray-200 px-2 py-1 rounded disabled:opacity-50"
                disabled={selectedQuantity === 0}
              >
                <Minus size={16} />
              </button>
              <span className="text-lg font-medium">{selectedQuantity}</span>
              <button
                onClick={handleIncrease}
                className="bg-gray-200 px-2 py-1 rounded disabled:opacity-50"
                disabled={selectedQuantity === currency?.amount}
              >
                <Plus size={16} />
              </button>
              <span className="text-xs text-gray-500">
                (Max: {currency?.amount})
              </span>
            </div>

            <p className="text-sm text-green-600 font-bold mt-2">
              <span className="font-semibold">Total:</span> ₹
              {(selectedQuantity * currency?.rateInINR)?.toFixed(2) || "0"}
            </p>
          </div>
        </div>

        {/* ✅ Book Button */}
        {isBooked ? (
          <button
            disabled
            className="mt-6 w-full bg-green-600 text-white py-2 px-4 rounded-lg cursor-not-allowed"
          >
            ✅ Order Placed
          </button>
        ) : (
          <button
            onClick={handleBookCurrency}
            className="mt-6 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
          >
            Book Currency
          </button>
        )}
      </div>
    </div>
  );
}
