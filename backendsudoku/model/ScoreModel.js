import mongoose from "mongoose";
import scoreSchema from "../schemas/ScoreSchema.js";

const Score = mongoose.model("Score", scoreSchema);

export default Score;