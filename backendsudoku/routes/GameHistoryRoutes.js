import express from "express";

import {
  createGameHistory,
  addMove,
  getMoves,
  completeGame,
  getUserGameHistory,
} from "../controllers/gameHistoryController.js";

const router = express.Router();

router.post("/create", createGameHistory);
router.post("/move", addMove);
router.get("/moves/:userId/:gameId", getMoves);
router.post("/complete", completeGame);
router.get("/user/:userId", getUserGameHistory);

export default router;
