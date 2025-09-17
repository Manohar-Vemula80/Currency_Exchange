const CurrencyBooking = require("../Model/CurrencyBooking");
const { sendCancelEmailHelper } = require("./emailhelper");
const mongoose = require("mongoose");


// 📌 Book a currency
const bookCurrency = async (req, res) => {
  try {
    const { currency, amount, rateInINR , posterId } = req.body;
    const userId = req.user._id;

    if (!userId || !currency || !amount || !rateInINR || !posterId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const totalValueINR = amount * rateInINR;

    const booking = new CurrencyBooking({
      userId,
      currency,
      posterId,
      amount,
      rateInINR,
      totalValueINR,
    });

    await booking.save();

    res.status(201).json({ message: "Currency booked successfully", booking });
  } catch (error) {
    console.error("Book Currency Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// 📌 Get all bookings for a user
const getUserBookings = async (req, res) => {
  try {
  //  const userId = req.params.userId;


   const bookings = await CurrencyBooking.find({ userId: req.user._id.toString() }).sort({
  bookedAt: -1,
});

    res.status(200).json(bookings);
  } catch (error) {
    console.error("Get Bookings Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
// DELETE booking
const deleteBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const userId = req.user._id;

    // 1️⃣ fetch the booking first
    const booking = await CurrencyBooking.findOne({ _id: bookingId, userId: userId })
      .populate("userId", "fullName email")
      .populate("posterId", "fullName email");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found or not yours" });
    }

    // 2️⃣ send cancel email to poster
    await sendCancelEmailHelper(booking);

    // 3️⃣ delete booking
    await CurrencyBooking.deleteOne({ _id: bookingId });

    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error) {
    console.error("❌ Delete booking error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};



module.exports = { deleteBooking , bookCurrency, getUserBookings };