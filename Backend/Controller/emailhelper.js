const Currency = require("../Model/Currency");
const { Resend } = require("resend");
const resend = new Resend(process.env.RESEND_API_KEY);

const sendCancelEmailHelper = async (booking) => {
  const poster = booking.posterId; // user who posted
  const bookedBy = booking.userId; // user who booked

  const post = await Currency.findById(booking.currency);

  await resend.emails.send({
    from: "Currency App <onboarding@resend.dev>",
    to: poster.email,
    subject: "Booking Cancelled for Your Post",
    html: `
      <h2>Hello ${poster.fullName},</h2>
      <p>The booking for your posted currency has been cancelled.</p>
      <p><b>Currency:</b> ${post.currency}</p>
      <p><b>Amount:</b> ${booking.amount}</p>
      <p><b>Rate in INR:</b> ${booking.rateInINR}</p>
      <hr/>
      <p>Cancelled by user: ${bookedBy.fullName} (${bookedBy.email})</p>
    `,
  });

  console.log("Cancel email sent to poster:", poster.email);
};

module.exports = { sendCancelEmailHelper };
