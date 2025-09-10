// controllers/columnController.js
const { Column, Board } = require("../models");

// Create Column
const createColumn = async (req, res) => {
  try {
    const { title, position, boardId } = req.body;

    if (!title || position === undefined || !boardId) {
      return res
        .status(400)
        .json({ error: "title, position, and boardId are required" });
    }

    // ensure board exists
    const board = await Board.findByPk(boardId);
    if (!board) {
      return res.status(404).json({ error: "Board not found" });
    }

    const column = await Column.create({ title, position, boardId });

    res.status(201).json({ message: "Column created successfully", column });
  } catch (error) {
    console.error("Error creating column:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Edit Column
const editColumn = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, position } = req.body;

    const column = await Column.findByPk(id);
    if (!column) {
      return res.status(404).json({ error: "Column not found" });
    }

    column.title = title || column.title;
    column.position = position ?? column.position;

    await column.save();

    res.json({ message: "Column updated successfully", column });
  } catch (error) {
    console.error("Error updating column:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Delete Column
const deleteColumn = async (req, res) => {
  try {
    const { id } = req.params;

    const column = await Column.findByPk(id);
    if (!column) {
      return res.status(404).json({ error: "Column not found" });
    }

    await column.destroy();

    res.json({ message: "Column deleted successfully" });
  } catch (error) {
    console.error("Error deleting column:", error);
    // res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  createColumn,
  editColumn,
  deleteColumn,
};
