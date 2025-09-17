import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import apiRoutes from "./routes/api.js";

dotenv.config();
connectDB();

const app = express();

// 👇 THIS IS IMPORTANT
app.use(express.json());

app.use("/api", apiRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
