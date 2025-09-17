const express = require("express");
const router = express.Router();
const upload = require("../Middleware/currency");
const authMiddleware = require("../Middleware/auth");

const { 
  postCurrency, 
  getCurrencyById, 
  deleteCurrency, 
  getAllCurrencies,
  getMyCurrencies
} = require("../Controller/Currency");

router.post("/", authMiddleware, upload.single("photo"), postCurrency);
router.get("/my", authMiddleware, getMyCurrencies);
router.get("/", getAllCurrencies);
router.get("/:id", getCurrencyById);
router.delete("/:id", authMiddleware, deleteCurrency);

module.exports = router;
