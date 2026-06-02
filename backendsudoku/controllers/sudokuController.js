import Sudoku from "../model/PresetModel.js";

// Create / Save Sudoku preset
export const savePreset = async (req, res) => {
  try {
    const { preset, difficulty } = req.body;

    const newPreset = await Sudoku.create({ preset, difficulty });

    res.json({
      message: "Preset saved successfully!",
      id: newPreset._id,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to save preset" });
  }
};
