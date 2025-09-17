import * as billService from "../services/billService.js";

export const createUser = async (req, res) => {
  try {
    const { name } = req.body;
    const user = await billService.createUser(name);
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createBill = async (req, res) => {
  try {
    const { userId, amount, dueDate } = req.body;
    const bill = await billService.createBill(userId, amount, dueDate);
    res.status(201).json(bill);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const payBill = async (req, res) => {
  try {
    const { userId, billId, paymentDate } = req.body;
    const { bill, reward } = await billService.payBill(
      userId,
      billId,
      paymentDate
    );
    res.json({
      message: "Bill paid successfully",
      bill,
      reward: reward || "No reward this time",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getRewards = async (req, res) => {
  try {
    const rewards = await billService.getUserRewards(req.params.userId);
    res.json(rewards);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getBills = async (req, res) => {
  try {
    const bills = await billService.getUserBills(req.params.userId);
    res.json(bills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
