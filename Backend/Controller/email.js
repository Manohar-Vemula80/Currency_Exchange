const jwt = require("jsonwebtoken");
const { Resend } = require("resend");
// const Booking = require("../Model/CurrencyBooking");
// const nodemailer = require("nodemailer");
const User = require("../Model/user");
const CurrencyBooking = require("../Model/CurrencyBooking");


const resend = new Resend(process.env.RESEND_API_KEY);

exports.sendBookingEmail = async (req, res) => {
    try {
        // ✅ decode user from token
        const token = req.headers.authorization?.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret123");
        

        const buyerEmail = decoded.email;   // comes from token payload
        const buyerName = decoded.fullName; // if you added it in token
        // console.log("Decoded JWT:", decoded);
        const { to, currency, amount, rateInINR } = req.body;

        await resend.emails.send({
            from: "Currency App <onboarding@resend.dev>", // ✅ safe default
            to: to, // seller’s email
            subject: "Your Currency was Booked! 🎉",
            html: `
        <h2>Hello ${to},</h2>
        <p>Your posted currency has just been booked!</p>
        <p><b>Currency:</b> ${currency}</p>
        <p><b>Amount:</b> ${amount}</p>
        <p><b>Rate in INR:</b> ${rateInINR}</p>
        <hr/>
        <p><b>Booked By:</b> ${buyerName || "Unknown User"} (${buyerEmail})</p>
      `,
        });

        res.json({ success: true, message: "Booking email sent ✅" });
    } catch (err) {
        console.error("❌ Email sending error:", err);
        res.status(500).json({ success: false, message: err.message });
    }
};
// controllers/email.js
exports.sendCancelEmail = async (req, res) => {
  try {
    const { bookingId } = req.body;

    // Find booking
    const booking = await CurrencyBooking.findById(bookingId).populate("userId");
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Poster info
    const Currency = require("../Model/Currency");
    const post = await Currency.findById(booking.currency).populate("posterId");
    const posterEmail = post.posterId.email;
    const posterName = post.posterId.fullName;

    // Send email
    await resend.emails.send({
      from: "Currency App <onboarding@resend.dev>",
      to: posterEmail,
      subject: "Booking Cancelled ❌",
      html: `
        <h2>Hello ${posterName},</h2>
        <p>The booking for your posted currency has been cancelled.</p>
        <p><b>Currency:</b> ${post.currency}</p>
        <p><b>Amount:</b> ${booking.amount}</p>
        <p><b>Rate in INR:</b> ${booking.rateInINR}</p>
        <hr/>
        <p>Cancelled by user: ${booking.userId.fullName} (${booking.userId.email})</p>
      `,
    });

    res.json({ success: true, message: "Cancel email sent ✅" });
  } catch (err) {
    console.error("❌ Error sending cancel email:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};





