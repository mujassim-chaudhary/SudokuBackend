import mongoose from "mongoose";

const moveSchema = new mongoose.Schema(
  {
    row: Number,
    col: Number,
    value: Number,
  },
  { timestamps: true }
);

const gameHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    gameId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
    moves: [moveSchema],
  },
  { timestamps: true }
);

export default gameHistorySchema;
