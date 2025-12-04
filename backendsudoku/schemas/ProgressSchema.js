import mongoose from "mongoose";

let progressSchema = new mongoose.Schema({
  progress: {
    type: [[Number]],
    required: true,
  },
  // createdAt: {
  //   type: Date,
  //   default: Date.now, // auto-sets when document is created
  // },
  // updatedAt: {
  //   type: Date,
  //   default: Date.now,
  // },
},  { timestamps: true }
);

export default progressSchema;
