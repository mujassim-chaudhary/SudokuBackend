import express from "express";
import {
  saveTypedInput,
  getTypedHistory,
} from "../controllers/userProgressController.js";

const router = express.Router();

// Save one typed cell (one history entry)
router.post("/typed", saveTypedInput);

// Get history for a specific user
router.get("/:userID", getTypedHistory);

export default router;
