import express from "express";
import {
  createUser,
  createBill,
  payBill,
  getRewards,
  getBills,
} from "../controllers/billController.js";

const router = express.Router();

router.post("/create-user", createUser);
router.post("/create-bill", createBill);
router.post("/pay-bill", payBill);
router.get("/rewards/:userId", getRewards);
router.get("/bills/:userId", getBills);

export default router;
