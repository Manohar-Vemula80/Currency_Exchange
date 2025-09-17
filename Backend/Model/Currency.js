const mongoose = require("mongoose");

const currencySchema = new mongoose.Schema(
  {
    currency: { type: String, required: true },
    amount: { type: Number, required: true },
    rateInINR: { type: Number, required: true },
    photo: { type: String },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // link to User model
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Currency || mongoose.model("Currency", currencySchema);
