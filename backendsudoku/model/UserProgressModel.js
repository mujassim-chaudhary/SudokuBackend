import mongoose from "mongoose";

import userProgressSchema from "../schemas/UserprogressSchema.js";

let UserProgress = mongoose.model("UserProgress", userProgressSchema);

export default UserProgress;