import express from "express";
import User from "../models/userModel.js";
import Bill from "../models/billModel.js";
import Reward from "../models/rewardModel.js";

const router = express.Router();

/**
 * Create a new user
 */
router.post("/create-user", async (req, res) => {
  try {
    const { name } = req.body;
    const user = await User.create({ name });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Create a new bill
 */
router.post("/create-bill", async (req, res) => {
  try {
    const { userId, amount, dueDate } = req.body;
    const bill = await Bill.create({ userId, amount, dueDate });
    res.status(201).json(bill);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Pay a bill + check rewards
 */
router.post("/pay-bill", async (req, res) => {
  try {
    const { userId, billId, paymentDate } = req.body;

    // Update bill with payment date
    const bill = await Bill.findOne({ _id: billId, userId });
    if (!bill) return res.status(404).json({ message: "Bill not found" });

    bill.paymentDate = new Date(paymentDate);
    await bill.save();

    // Find last 3 paid bills
    const lastThreeBills = await Bill.find({
      userId,
      paymentDate: { $ne: null }
    })
      .sort({ dueDate: -1 })
      .limit(3);

    let reward = null;

    // Check reward condition
    if (
      lastThreeBills.length === 3 &&
      lastThreeBills.every(b => b.paymentDate <= b.dueDate)
    ) {
      reward = await Reward.create({ userId });
    }

    res.json({
      message: "Bill paid successfully",
      bill,
      reward: reward || "No reward this time"
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Get rewards for a user
 */
router.get("/rewards/:userId", async (req, res) => {
  try {
    const rewards = await Reward.find({ userId: req.params.userId });
    res.json(rewards);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Get bills for a user
 */
router.get("/bills/:userId", async (req, res) => {
  try {
    const bills = await Bill.find({ userId: req.params.userId });
    res.json(bills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
