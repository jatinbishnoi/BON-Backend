import User from "../models/userModel.js";
import Bill from "../models/billModel.js";
import Reward from "../models/rewardModel.js";

export const createUser = async (name) => {
  return await User.create({ name });
};

export const createBill = async (userId, amount, dueDate) => {
  return await Bill.create({ userId, amount, dueDate });
};

export const payBill = async (userId, billId, paymentDate) => {
  const bill = await Bill.findOne({ _id: billId, userId });
  if (!bill) throw new Error("Bill not found");

  bill.paymentDate = new Date(paymentDate);
  await bill.save();

  // last 3 paid bills
  const lastThreeBills = await Bill.find({ userId, paymentDate: { $ne: null } })
    .sort({ dueDate: -1 })
    .limit(3);

  let reward = null;

  if (
    lastThreeBills.length === 3 &&
    lastThreeBills.every((b) => b.paymentDate <= b.dueDate)
  ) {
    reward = await Reward.create({ userId });
  }

  return { bill, reward };
};

export const getUserRewards = async (userId) => {
  return await Reward.find({ userId });
};

export const getUserBills = async (userId) => {
  return await Bill.find({ userId });
};
