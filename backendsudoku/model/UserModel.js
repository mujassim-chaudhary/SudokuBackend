import mongoose from "mongoose";

import userSchema from "../schemas/UserSchema.js";

let User = mongoose.model("User", userSchema);

export default User;