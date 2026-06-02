import User from "../model/UserModel.js";
import LoginUser from "../model/LoginUserModel.js";
import bcrypt from "bcryptjs";
import generateTokens from "../utils/generateTokens.js";
import jwt from "jsonwebtoken";

// ----------------------------
// REGISTER USER

// ----------------------------
export const register = async (req, res) => {
  try {
    const { username, password } = req.body;

    // check if username already exists
    let existed = await User.findOne({ username });
    if (existed) {
      return res.status(400).json({ message: "Username already taken" });
    }

    // hash password handled by model (pre-save)
    const user = await User.create({ username, password });

    return res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.log("REGISTER ERROR:", error); // 🔥 ADD THIS LINE

    return res
      .status(500)
      .json({ message: "Registration failed", error: error.message });
  }
};

// ----------------------------
// LOGIN USER
// ----------------------------
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "Invalid username" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: "Wrong password" });
 

    // -----------------------------
    // SAVE LOGIN HISTORY
    // -----------------------------
    await LoginUser.create({
      userID: user._id,
      loginUsername: user.username,
    });

    // Generate access + refresh tokens
    const tokens = generateTokens(user._id);

    // Save refresh token in cookie
    res.cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      secure: false, // ❗ Change to true in production
      sameSite: "lax",
    });

    

    return res.json({
      message: "Login successful",
      accessToken: tokens.accessToken,
      user: {
        id: user._id,
        username: user.username,
      },
    });
  } catch (error) {
    console.log("Login ERROR:", error); // 🔥 ADD THIS LINE or to handel the error in the terminal
    return res
      .status(500)
      .json({ message: "Login error", error: error.message });
  }
};

// ----------------------------
// TO GET THE LATEST LOGIN USER
// ----------------------------
export const getLatestLoginUser = async (req, res) =>{
  try{
    const saved = await LoginUser.findOne().sort({createdAt: -1});

    if(!saved) {
      return res.status(404).json({
        message: "No progress found",
      });
    }

    return res.status(200).json({
      message: "Login User Found",
      userid: saved.userID,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error happen",
      error: error.message,
    });
  }
};


// ----------------------------
// LOGOUT USER
// ----------------------------
export const logout = (req, res) => {
  res.clearCookie("refreshToken");
  res.json({ message: "Logged out successfully" });
};

// ----------------------------
// REFRESH TOKEN
// ----------------------------
export const refresh = async (req, res) => {
  try {
    // Get refresh token from cookies
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
      return res.status(401).json({ message: "No refresh token provided" });
    }

    // Verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ message: "User not found" });

    // Generate new access + refresh tokens
    const tokens = generateTokens(user._id);

    // Save new refresh token in cookie
    res.cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      secure: false, // 🔹 set true in production
      sameSite: "lax",
    });

    // Send new access token to client
    return res.json({
      accessToken: tokens.accessToken,
      user: {
        id: user._id,
        username: user.username,
      },
    });
  } catch (error) {
    console.log("Refresh ERROR:", error);
    return res
      .status(403)
      .json({ message: "Invalid refresh token", error: error.message });
  }
};
