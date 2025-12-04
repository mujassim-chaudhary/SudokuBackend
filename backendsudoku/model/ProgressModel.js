import mongoose from "mongoose";

import progressSchema from "../schemas/ProgressSchema.js";

let Progress = mongoose.model("Progress",progressSchema);

export default Progress;