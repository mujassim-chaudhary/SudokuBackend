import UserProgress from "../model/UserProgressModel.js";

// STORE history entry for typed input
export const saveTypedInput = async (req, res) => {
  try {
    const { userID, row, col, value } = req.body;

    const entry = await UserProgress.create({
      userID,
      input: { row, col, value },
    });

    return res.status(201).json({
      message: "Typed input saved",
      history: entry,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error saving typed input",
      error: error.message,
    });
  }
};

export const getTypedHistory = async (req, res) => {
  try {
    const { userID } = req.params; 

    const history = await UserProgress.find({ userID });

    return res.status(200).json({
      message: "User input history",
      history,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error fetching history",
      error: error.message,
    });
  }
};

