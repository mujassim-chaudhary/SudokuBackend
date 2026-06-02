import Score from "../model/ScoreModel.js";

export const saveScore = async (req, res) => {
  try {
    const { userId, gameId, difficulty, score } = req.body;

    const newScore = await Score.create({
      userId,
      gameId,
      difficulty,
      score,
    });

    res.status(201).json({
      message: "Score saved successfully",
      score: newScore,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to save score" });
  }
};

// GET USER SCORE HISTORY
export const getScoresByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const scores = await Score.find({ userId })
      .sort({ createdAt: -1 }) // latest first
      .populate("gameId", "_id")
      .lean();

    res.status(200).json(scores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch scores" });
  }
};
