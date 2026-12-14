const express = require("express");
const { body } = require("express-validator");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { getMe, protect } = require("../Controller/user");

const { validateRequest } = require("../Middleware/validate");
const { registerUser, loginUser } = require("../Controller/user");

const router = express.Router();

// ✅ Ensure uploads folder exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir); // absolute path instead of just "uploads/"
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// ---------------- REGISTER ----------------
router.post(
  "/register",
  upload.single("photo"), // field name = "photo"
  [
    body("fullName").notEmpty().withMessage("Full name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("phone")
      .matches(/^[0-9]{10}$/)
      .withMessage("Phone must be 10 digits"),
    body("address")
      .isLength({ min: 5 })
      .withMessage("Address must be at least 5 characters"),
  ],
  validateRequest,
  registerUser
);

// ---------------- LOGIN ----------------
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validateRequest,
  loginUser
);

module.exports = router;
router.get("/me", protect, getMe);