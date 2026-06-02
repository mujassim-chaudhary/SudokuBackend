import Preset from "../model/PresetModel.js";
import GameSession from "../model/GameSessionModel.js";

export const startGame = async (req, res) => {
  try {
    const { userID, presetID} = req.body;

    if (!userID || !presetID) {
      return res.status(400).json({ message: "userID and presetID are required" });
    }

    // Find preset by ID
    const preset = await Preset.findById(presetID);
    if (!preset) {
      return res.status(404).json({ message: "Preset not found" });
    }

    // Create new game session
    const session = await GameSession.create({
      userID,
      presetID,
      presetBoard: preset.preset,
    }); 

    return res.status(201).json({
      message: "Game started successfully",
      session,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error starting game",
      error: error.message,
    });
  }
};
