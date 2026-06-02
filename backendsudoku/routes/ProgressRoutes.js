// import express from "express";
// import Progress from "../model/ProgressModel.js";

// let router = express.Router();

// // // to save the progress value of sudoku
// // router.post("/save", async (req,res) =>{
// //     try{
// //         let {progress} = req.body;

// //         let newProgress = new Progress({progress});
// //         await newProgress.save();
// //         res.json({message: "Progress saved successfully!"})
// //     } catch (err){
// //         res.status(500).json({err : " failed to save Preset"});
// //     }
// // })

// // create Progress ( create new document only) and POST ROUTE
// router.post("/create", async (req, res) => {
//   try {
//     let { progress } = req.body;

//     let newProgress = new Progress({ progress });
//     await newProgress.save();

//     return res.status(201).json({
//       message: "Progress document created",
//       progress: newProgress,
//       id: newProgress._id,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       message: "Error creating",
//       error: error.message,
//     });
//   }
// });

// // UPDATE PROGRESS (Updates the existing document only) and PUT ROUTE
// router.put("/update/:id", async (req, res) => {
//   try {
//     let { id } = req.params;
//     let { progress } = req.body;

//     let updated = await Progress.findByIdAndUpdate(
//       id,
//       { progress },
//       { new: true }
//     );

//     if (!updated) {
//       return res.status(404).json({
//         message: "Document not found",
//       });
//     }

//     return res.status(200).json({
//       message: "Progress Updated successfully",
//       progress: updated,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       message: "Error updating progree",
//       error: error.message,
//     });
//   }
// });

// // Load Progress from database when we refresh the page and GET ROUTE
// router.get("/", async (req, res) => {
//   try {
//     let saved = await Progress.findOne().sort({ createdAt: -1 }); // latest document

//     if (!saved) {
//       return res.status(404).json({
//         message: "No progress found",
//       });
//     }

//     return res.status(200).json({
//       message: "Progress founded",
//       progress: saved.progress,
//       id: saved._id,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       message: "Error loading message",
//       error: error.message,
//     });
//   }
// });

// // delete the latest document from collection
// // router.delete("/delete", async (req, res) => {
// // await Progress.findOneAndDelete().sort({ createdAt: -1 });
// // });

// // delete the latest document from collection
// router.delete("/delete", async (req, res) => {
//   try {
//     const latest = await Progress.findOne().sort({ createdAt: -1 });

//     if (!latest) {
//       return res
//         .status(404)
//         .json({ success: false, message: "No document found" });
//     }

//     await Progress.findByIdAndDelete(latest._id);

//     res.status(200).json({
//       success: true,
//       message: "Latest progress deleted",
//       deleted: latest,
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, error: error.message });
//   }
// });

// export default router;

import express from "express";
import {
  createProgress,
  updateProgress,
  getLatestProgress,
  deleteLatestProgress
} from "../controllers/progressController.js";

const router = express.Router();

router.post("/create", createProgress);
router.put("/update/:id", updateProgress);
router.get("/", getLatestProgress);
router.delete("/delete", deleteLatestProgress);

export default router;
