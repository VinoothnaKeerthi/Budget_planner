// backend/routes/expenses.js
const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const auth = require("../middleware/auth");

// GET /api/transactions - return transactions for logged-in user
router.get("/transactions", auth, async (req, res) => {
  try {
    console.log("REQ.USER = ", req.user); // <--- ADD THIS

    const userId = req.user.id || req.user._id || req.user.userId;

    if (!userId) {
      return res.status(400).json({ message: "User id not found in token" });
    }

    const expenses = await Expense.find({ user: userId }).sort({ date: -1 }).lean();
    return res.json(expenses);
  } catch (err) {
    console.error("GET /transactions error:", err);
    return res.status(500).json({ message: "Error fetching history" });
  }
});


module.exports = router;
