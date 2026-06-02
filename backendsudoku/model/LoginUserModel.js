import mongoose from "mongoose";

import loginUserSchema from "../schemas/LoginUserSchema.js";

let LoginUser = mongoose.model("LoginUser", loginUserSchema);

export default LoginUser;