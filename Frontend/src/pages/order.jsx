import { useEffect, useState } from "react";
import axios from "axios";

export default function Order() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [photos, setPhotos] = useState([]);
  const token = localStorage.getItem("token");

  // Fetch user orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/bookings/cart", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setOrders(Array.isArray(res.data) ? res.data : res.data.orders || []);
      } catch (err) {
        console.error("❌ Fetch orders error:", err);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  // Fetch currency info (for photos, rates)
  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/currencies", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const loaded = res.data.map((c) => ({
          id: c._id,
          src: `http://localhost:5000${c.photo}`,
          currency: c.currency,
          rate: c.rateInINR,
        }));

        setPhotos(loaded);
      } catch (err) {
        console.error("❌ Error fetching currencies:", err);
      }
    };

    fetchCurrencies();
  }, [token]);

  // Delete booking + send cancel email
 const handleRemove = async (bookingId) => {
  try {
    await axios.delete(`http://localhost:5000/api/bookings/${bookingId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    // Update UI instantly
    setOrders((prev) => prev.filter((order) => order._id !== bookingId));
    alert("Booking removed and email sent ✅"); // email is sent internally
  } catch (err) {
    console.error("❌ Remove booking error:", err);
    alert("Failed to remove booking");
  }
};


  if (loading) return <p className="text-center mt-10">Loading orders...</p>;

  if (!Array.isArray(orders) || orders.length === 0) {
    return <p className="text-center mt-10 text-gray-600">No orders yet.</p>;
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-center">My Orders</h2>
      <div className="space-y-4 max-w-2xl mx-auto">
        {orders.map((order) => {
          const photo = photos.find((p) => p.id === order.currency);

          return (
            <div
              key={order._id}
              className="bg-white rounded-xl shadow p-4 border border-gray-200 flex justify-between items-start"
            >
              <div>
                <p>
                  <strong>Currency:</strong> {photo ? photo.currency : "Unknown"}
                </p>
                <p>
                  <strong>Amount:</strong> {order.amount}
                </p>
                <p>
                  <strong>Total in INR:</strong>{" "}
                  ₹{order.totalValueINR || (photo ? order.amount * photo.rate : "N/A")}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Ordered on: {new Date(order.bookedAt).toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => handleRemove(order._id)}
                className="ml-4 px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
