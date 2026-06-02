
// import express from "express";

// import Preset from '../model/PresetModel.js';

// let router = express.Router();

// // save preset or prefilled value of sudoku
// router.post("/save", async (req,res) =>{
//     try{
//        let {preset,difficulty} = req.body;

//        let newPreset = new Preset({preset,difficulty});
//        await newPreset.save();

//        res.json({message: "Preset saved successfully!",  id: newPreset._id});
//     } catch (error) {
//        res.status(500).json({error: "Failed to save Preset"});
//     }
// });

// export default router;

import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { savePreset } from "../controllers/sudokuController.js";

const router = express.Router();

// 🔐 PROTECTED
router.post("/save", protect, savePreset);


export default router;
