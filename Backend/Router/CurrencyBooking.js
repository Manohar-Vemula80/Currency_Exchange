const express = require("express");
const { bookCurrency, getUserBookings } = require("../Controller/CurrencyBooking");
const authMiddleware = require("../Middleware/auth");
const Booking = require("../Model/CurrencyBooking");
const { deleteBooking } = require("../Controller/CurrencyBooking");

const router = express.Router();

router.post("/book", authMiddleware, bookCurrency);
router.get("/cart", authMiddleware, getUserBookings);
router.get("/:userId", getUserBookings);
router.delete("/:id", authMiddleware, deleteBooking);


module.exports = router;
