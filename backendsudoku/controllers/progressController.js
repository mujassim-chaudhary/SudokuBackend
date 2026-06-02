import Progress from "../model/ProgressModel.js";

// CREATE new progress document (POST)
export const createProgress = async (req, res) => {
  try {
    const { progress } = req.body;

    const newProgress = await Progress.create({ progress });

    return res.status(201).json({
      message: "Progress document created",
      progress: newProgress,
      id: newProgress._id,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error creating progress",
      error: error.message,
    });
  }
};

// UPDATE progress document (PUT)
export const updateProgress = async (req, res) => {
  try {
    const { id } = req.params;
    const { progress } = req.body;

    const updated = await Progress.findByIdAndUpdate(
      id,
      { progress },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Progress document not found",
      });
    }

    return res.status(200).json({
      message: "Progress updated successfully",
      progress: updated,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error updating progress",
      error: error.message,
    });
  }
};

// GET latest progress document
export const getLatestProgress = async (req, res) => {
  try {
    const saved = await Progress.findOne().sort({ createdAt: -1 });

    if (!saved) {
      return res.status(404).json({
        message: "No progress found",
      });
    }

    return res.status(200).json({
      message: "Progress found",
      progress: saved.progress,
      id: saved._id,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error loading progress",
      error: error.message,
    });
  }
};

// DELETE latest progress document
export const deleteLatestProgress = async (req, res) => {
  try {
    const latest = await Progress.findOne().sort({ createdAt: -1 });

    if (!latest) {
      return res.status(404).json({
        success: false,
        message: "No document found",
      });
    }

    await Progress.findByIdAndDelete(latest._id);

    return res.status(200).json({
      success: true,
      message: "Latest progress deleted",
      deleted: latest,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
