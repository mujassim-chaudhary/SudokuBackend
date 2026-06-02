import mongoose from "mongoose";

let presetSchemas = new mongoose.Schema(
  {
    preset: {
      type: [[Number]], // 2D array of number
      requried: true,
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard", "none"],
      requried: true,
    },
  },
  { timestamps: true }
);

export default presetSchemas;
