// import express from "express";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import User  from "../model/UserModel.js";

// const router = express.Router();

// const ACCESS_SECRET = "your_access_secret";
// const REFRESH_SECRET = "your_refresh_secret";

// // 🔹 Register User
// router.post("/register", async (req, res) => {
//   const { username, password } = req.body;

//   const hashed = await bcrypt.hash(password, 10);

//   const user = await User.create({
//     username,
//     password: hashed,
//   });

//   res.status(201).json({ message: "User registered" });
// });

// // 🔹 Login User
// router.post("/login", async (req, res) => {
//   const { username, password } = req.body;

//   const user = await User.findOne({ username });
//   if (!user) return res.status(400).json({ message: "Invalid user" });

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) return res.status(400).json({ message: "Wrong password" });

//   const accessToken = jwt.sign({ id: user._id }, ACCESS_SECRET, {
//     expiresIn: "15m",
//   });
//   const refreshToken = jwt.sign({ id: user._id }, REFRESH_SECRET, {
//     expiresIn: "7d",
//   });

//   // Save refresh token in cookie
//   res.cookie("refreshToken", refreshToken, {
//     httpOnly: true,
//     secure: false,
//     sameSite: "lax",
//   });

//   res.json({ accessToken });
// });

// // 🔹 Logout User
// router.post("/logout", (req, res) => {
//   res.clearCookie("refreshToken"); // remove cookie
//   res.json({ message: "Logged out" });
// });

// export default router;

import express from "express";
import { register, login, logout, refresh , getLatestLoginUser } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/loginuseridget", getLatestLoginUser);
router.post("/refresh", refresh);
router.post("/logout", logout);

export default router;
