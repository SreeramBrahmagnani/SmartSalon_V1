import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import barberRoutes from "./routes/barber.js";
import Barber from "./models/Barber.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/barber", barberRoutes);


// Simple test route
app.get("/", (req, res) => {
  res.send("Server is running!");
});

const PORT = process.env.PORT || 5000;
app.get("/shops", async (req, res) => {
  try {
    const shops = await Barber.find(
      {},
      {
        name: 1,
        shopId: 1,
        latitude: 1,
        longitude: 1,
        status: 1,
        lastUpdated: 1,
        phone: 1,
        address: 1
      }
    ).lean();

    res.json(shops);
  } catch (err) {
    console.error("Error fetching shops:", err);
    res.status(500).json({ message: "Server error" });
  }
});


const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error("Error:", err.message);
  }
};

start();
