import mongoose from "mongoose";

let loginUserSchema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    loginUsername: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default loginUserSchema;