import mongoose from "mongoose";

const gameSessionSchema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    presetID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Preset",
      required: true,
    },
    presetBoard: {
      type: Array,
      required: true,
    },
  },
  { timestamps: true }
);

export default gameSessionSchema;