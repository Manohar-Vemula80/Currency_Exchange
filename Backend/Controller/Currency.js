const Currency = require("../Model/Currency");

// POST a currency
exports.postCurrency = async (req, res) => {
  try {
    const { currency, rateInINR, amount } = req.body;
    const photo = req.file ? `/uploads/${req.file.filename}` : null;

    const newCurrency = new Currency({
      currency,
      rateInINR,
      amount,
      photo,
      userId: req.user.id, // user from authMiddleware
    });

    await newCurrency.save();

    // populate user details immediately
    const populatedCurrency = await Currency.findById(newCurrency._id)
      .populate("userId", "fullName photo email");

    res.status(201).json({ success: true, currency: populatedCurrency });
  } catch (err) {
    console.error("❌ Error posting currency:", err);
    res.status(500).json({ message: "Failed to post currency" });
  }
};

// GET all currencies (all users’ posts)
exports.getAllCurrencies = async (req, res) => {
  try {
    const currencies = await Currency.find()
      .populate("userId", "fullName photo email") // show who posted it
      .sort({ createdAt: -1 });

    res.status(200).json(currencies);
  } catch (err) {
    console.error("❌ Error fetching currencies:", err);
    res.status(500).json({ message: "Failed to fetch currencies" });
  }
};

// GET one by ID
exports.getCurrencyById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) return res.status(400).json({ message: "Currency ID is required" });

    const currency = await Currency.findById(req.params.id).populate("userId", "fullName email phone address photo");

    if (!currency) return res.status(404).json({ message: "Currency not found" });

    res.status(200).json(currency);
  } catch (err) {
    console.error("❌ Error fetching currency:", err);
    res.status(500).json({ message: "Failed to fetch currency" });
  }
};

// DELETE currency (only owner can delete)
exports.deleteCurrency = async (req, res) => {
  try {
    const currency = await Currency.findById(req.params.id);
    if (!currency) return res.status(404).json({ message: "Currency not found" });

    // check ownership
    if (currency.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to delete this post" });
    }

    await currency.deleteOne();
    res.status(200).json({ success: true, message: "Currency deleted" });
  } catch (err) {
    console.error("❌ Error deleting currency:", err);
    res.status(500).json({ message: "Failed to delete currency" });
  }
};

exports.getMyCurrencies = async (req, res) => {
  try {
    const currencies = await Currency.find({ userId: req.user.id })
      .sort({ createdAt: -1 });
    res.status(200).json(currencies);
  } catch (err) {
    console.error("❌ Error fetching user currencies:", err);
    res.status(500).json({ message: "Failed to fetch user currencies" });
  }
};
