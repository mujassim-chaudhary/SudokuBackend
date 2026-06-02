import mongoose from "mongoose";

import gameSessionSchema from "../schemas/GameSessionSchema.js";

let GameSession = mongoose.model("GameSession", gameSessionSchema);

export default GameSession;     