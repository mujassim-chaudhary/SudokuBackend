
// // require("dotenv").config();

// // const express = require("express");
// // const mongoose = require("mongoose");
// // import PresetRoutes from './routes/PresetRoutes';

// import dotenv from "dotenv";
// dotenv.config();

// import express from "express";
// import cors from "cors";
// import mongoose from "mongoose";
// import router from "./routes/PresetRoutes.js";   // FIXED
// import ProgressRoutes from "./routes/ProgressRoutes.js";
// import UserRoutes from "./routes/UserRoutes.js";

// const PORT = process.env.PORT || 3002;
// const uri = process.env.MONGO_URL;

// const app = express();
// app.use(express.json());
// // app.use(cors());

// app.use(
//   cors({
//     origin: "http://localhost:3000",
//     credentials: true,
//   })
// );

// app.use("/sudoku", router);
// app.use("/progress",ProgressRoutes);
// app.use("/auth", UserRoutes);




// app.listen(PORT, () =>{
//     console.log("App started");
//     mongoose.connect(uri);
//     console.log("DB connected");
// })

import dotenv from "dotenv";
dotenv.config(); // MUST be first

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRoutes from "./routes/UserRoutes.js";
import sudokuRoutes from "./routes/PresetRoutes.js";
import progressRoutes from "./routes/ProgressRoutes.js";
import userProgressRoutes from "./routes/UserProgressRoutes.js";
import GameSessionRoutes from "./routes/GameSessionRoutes.js";
import GameHistoryRoutes from "./routes/GameHistoryRoutes.js";
import ScoreRoutes from "./routes/ScoreRoutes.js";

import { env } from "./config/env.js";

const app = express();

connectDB();
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/auth", authRoutes);
app.use("/sudoku", sudokuRoutes);
app.use("/progress", progressRoutes);
app.use("/userprogress", userProgressRoutes);
app.use("/session", GameSessionRoutes);
app.use("/history", GameHistoryRoutes);
app.use("/score", ScoreRoutes);

app.listen(env.PORT, () => console.log(`Server running on ${env.PORT}`));



