// index.js
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
// const currencyBookingRoutes = require("./Router/CurrencyBooking");

// Load environment variables
dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());


// Basic route
app.get("/", (req, res) => {
  res.send("Currency Exchange Backend is running...");
});

const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

  // Routes
app.use("/api/auth", require("./Router/user"));
app.use("/api/bookings", require("./Router/CurrencyBooking"));
app.use("/api/currencies", require("./Router/Currency"));
app.use("/api/email", require("./Router/email"));

// Server listening
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
