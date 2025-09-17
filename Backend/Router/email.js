const express = require("express")
const { sendBookingEmail,sendCancelEmail } = require("../Controller/email");

const router = express.Router();

router.post("/send-booking-email", sendBookingEmail);
router.post("/send-cancel-email", sendCancelEmail);

exports = module.exports = router;
