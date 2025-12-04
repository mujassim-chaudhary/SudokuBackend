// require("dotenv").config();

// const express = require("express");
// const mongoose = require("mongoose");
// import PresetRoutes from './routes/PresetRoutes';

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import router from "./routes/PresetRoutes.js";   // FIXED
import ProgressRoutes from "./routes/ProgressRoutes.js";
import UserRoutes from "./routes/UserRoutes.js";

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();
app.use(express.json());
// app.use(cors());

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use("/sudoku", router);
app.use("/progress",ProgressRoutes);
app.use("/auth", UserRoutes);




app.listen(PORT, () =>{
    console.log("App started");
    mongoose.connect(uri);
    console.log("DB connected");
})