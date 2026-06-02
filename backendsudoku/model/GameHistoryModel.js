import mongoose from "mongoose";

import gameHistorySchema from "../schemas/GameHistorySchema.js";

let GameHistory = mongoose.model("GameHistory", gameHistorySchema);

export default GameHistory;     