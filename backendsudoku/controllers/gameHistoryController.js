import GameHistory from "../model/GameHistoryModel.js";

// to store the Game Session history wtih status
export const createGameHistory = async (req, res) => {
  try {
    const { userId, gameId } = req.body;

    const newGame = await GameHistory.create({
      userId,
      gameId,
      status: "pending",
      moves: [],
    });

    return res.status(201).json({
      message: "Game history store successfully",
      newGame,
    });
  } catch (err) {
    res.status(500).json({ message: "Error creating game" });
  }
};

// to add the Moves and status when they are update

export const addMove = async (req, res) => {
  try {
    const { userId, gameId, row, col, value } = req.body;

    const game = await GameHistory.findOne({ userId, gameId });
    if (!game) return res.status(404).json({ message: "Game not found" });

    game.moves.push({ row, col, value });
    game.status = "in-progress";

    await game.save();

    res.json({ message: "Move saved", moves: game.moves });
  } catch (err) {
    res.status(500).json({ message: "Error saving move" });
  }
};

// to get the all data from the database of the gameHistory
export const getMoves = async (req, res) => {
  try {
    const { userId, gameId } = req.params;

    const game = await GameHistory.findOne({ userId, gameId   });

    if (!game) return res.status(404).json({ message: "Game not found" });

    return res.status(200).json({
      message: "Game history get successfully",
      game,
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching moves" });
  }
};

// to update the status when user solve the sudoku
export const completeGame = async (req, res) => {
  try {
    const { userId, gameId } = req.body;

    await GameHistory.findOneAndUpdate({ userId, gameId }, { status: "completed" });

    res.json({ message: "Game completed" });
  } catch (err) {
    res.status(500).json({ message: "Error updating status" });
  }
};


// To get the all game history played by the user
export const getUserGameHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    const games = await GameHistory.find({ userId })
      .sort({ createdAt: -1 }); // latest first

    return res.status(200).json({
      message: "All game history fetched",
      games,
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching game history" });
  }
};
