import express from "express";
import { saveScore, getScoresByUser } from "../controllers/scoreController.js";

const router = express.Router();

router.post("/save", saveScore);  // to save the data in the db
router.get("/user/:userId", getScoresByUser);  // to get the data from the db

export default  router;
