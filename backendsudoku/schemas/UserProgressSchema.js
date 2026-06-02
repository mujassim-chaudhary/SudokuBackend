import mongoose from "mongoose";

let userProgressSchema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // stores individual user inputs
    input: {
      row: { type: Number, required: true },
      col: { type: Number, required: true },
      value: { type: Number, required: true },
    },
  },
  { timestamps: true }
);

export default userProgressSchema;
