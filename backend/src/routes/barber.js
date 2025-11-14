import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { updateStatus } from "../controllers/barberController.js";

const router = express.Router();

router.put("/status", authMiddleware, updateStatus);

export default router;
