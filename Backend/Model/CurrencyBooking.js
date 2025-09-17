const mongoose = require("mongoose");

const currencyBookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // the person who booked
  posterId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // the person who posted the currency
  currency: { type: String, required: true },
  amount: { type: Number, required: true },
  rateInINR: { type: Number, required: true },
  totalValueINR: { type: Number, required: true },
  bookedAt: { type: Date, default: Date.now },
});

module.exports =
  mongoose.models.CurrencyBooking ||
  mongoose.model("CurrencyBooking", currencyBookingSchema);
