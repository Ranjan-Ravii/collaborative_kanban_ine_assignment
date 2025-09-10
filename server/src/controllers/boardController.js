// create board
// delete board
// edit

// controllers/boardController.js
const { Board } = require("../models");

// Create Board
const createBoard = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ error: "Board name is required" });
    }

    const board = await Board.create({ title, description });

    res.status(201).json({ message: "Board created successfully", board });
  } catch (error) {
    console.error("Error creating board:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Edit Board
const editBoard = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const board = await Board.findByPk(id);
    if (!board) {
      return res.status(404).json({ error: "Board not found" });
    }

    board.title = title || board.title;
    board.description = description || board.description;

    await board.save();

    res.json({ message: "Board updated successfully", board });
  } catch (error) {
    console.error("Error updating board:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Delete Board
const deleteBoard = async (req, res) => {
  try {
    const { id } = req.params;

    const board = await Board.findByPk(id);
    if (!board) {
      return res.status(404).json({ error: "Board not found" });
    }

    await board.destroy();

    res.json({ message: "Board deleted successfully" });
  } catch (error) {
    console.error("Error deleting board:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  createBoard,
  editBoard,
  deleteBoard,
};
