const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const auth = require("../middleware/auth");

// GET: all past transactions of logged-in user
router.get("/transactions", auth, async (req, res) => {
  try {
    const userId = req.user.id; // comes from your JWT token
    
    const expenses = await Expense.find({ user: userId })
      .sort({ date: -1 }); // newest first

    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: "Error fetching history" });
  }
});

module.exports = router;
