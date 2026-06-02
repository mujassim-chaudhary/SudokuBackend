import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import userSchema from "../schemas/UserSchema.js";

// let User = mongoose.model("User", userSchema);


// Prevent "OverwriteModelError"
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;