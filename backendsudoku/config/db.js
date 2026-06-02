// import mongoose from "mongoose";
// import dotenv from "dotenv";
// dotenv.config();

import dotenv from "dotenv";
dotenv.config();   // ✅ load first

import express from "express";
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.log("❌ Error connecting database:", err.message);
    process.exit(1);
  }
};

export default connectDB;
