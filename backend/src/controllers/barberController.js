import Barber from "../models/Barber.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Counter from "../models/Counter.js";

const SALT_ROUNDS = 10;



export const register = async (req, res) => {
  try {
    const { name, phone, password, latitude, longitude, address } = req.body;

    // Validate required fields
    if (!name || !phone || !password || !latitude || !longitude) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check if phone is already registered
    const existing = await Barber.findOne({ phone });
    if (existing) {
      return res.status(400).json({ message: "Phone already registered" });
    }

// Generate sequential shopId
let counter = await Counter.findOneAndUpdate(
  { name: "shopId" },
  { $inc: { lastId: 1 } },
  { new: true, upsert: true }
);

const shopId = counter.lastId;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Create barber entry
    const barber = await Barber.create({
      name,
      shopId,
      phone,
      password: hashedPassword,
      latitude,
      longitude,
      address: address || "",
      status: "BUSY",  // default
      lastUpdated: Date.now()
    });

    return res.status(201).json({
      message: "Barber registered successfully",
      shopId: barber.shopId,
      id: barber._id
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
export const login = async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (!phone || !password) {
      return res.status(400).json({ message: "Missing phone or password" });
    }

    // Check if barber exists
    const barber = await Barber.findOne({ phone });
    if (!barber) {
      return res.status(400).json({ message: "Invalid phone or password" });
    }

    // Compare password with hashed password
    const isMatch = await bcrypt.compare(password, barber.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid phone or password" });
    }

    // Create JWT token
    const token = jwt.sign(
      { id: barber._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      message: "Login successful",
      token,
      barber: {
        id: barber._id,
        shopId: barber.shopId,
        name: barber.name,
        phone: barber.phone
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
export const updateStatus = async (req, res) => {
  try {
    const barberId = req.userId; // from JWT
    const { status } = req.body;

    if (!["FREE", "BUSY"].includes(status)) {
      return res.status(400).json({ message: "Invalid status. Use FREE or BUSY." });
    }

    const barber = await Barber.findByIdAndUpdate(
      barberId,
      { status, lastUpdated: Date.now() },
      { new: true }
    );

    if (!barber) {
      return res.status(404).json({ message: "Barber not found" });
    }

    res.json({
      message: "Status updated",
      status: barber.status,
      lastUpdated: barber.lastUpdated
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
