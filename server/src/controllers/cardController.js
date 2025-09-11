// controllers/cardController.js
const { Card, Column } = require("../models");

// Create Card
const createCard = async (req, res) => {
  try {
    const { title, description, position, columnId } = req.body;

    if (!title || position === undefined || !columnId) {
      return res
        .status(400)
        .json({ error: "title, position, and columnId are required" });
    }

    // Ensure column exists
    const column = await Column.findByPk(columnId);
    if (!column) {
      return res.status(404).json({ error: "Column not found" });
    }

    const card = await Card.create({ title, description, position, columnId });

    res.status(201).json({ message: "Card created successfully", card });
  } catch (error) {
    console.error("Error creating card:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Edit Card
const editCard = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, position } = req.body;

    const card = await Card.findByPk(id);
    if (!card) {
      return res.status(404).json({ error: "Card not found" });
    }

    card.title = title || card.title;
    card.description = description || card.description;
    card.position = position ?? card.position;

    await card.save();

    res.json({ message: "Card updated successfully", card });
  } catch (error) {
    console.error("Error updating card:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Delete Card
const deleteCard = async (req, res) => {
  try {
    const { id } = req.params;

    const card = await Card.findByPk(id);
    if (!card) {
      return res.status(404).json({ error: "Card not found" });
    }

    await card.destroy();

    res.json({ message: "Card deleted successfully" });
  } catch (error) {
    console.error("Error deleting card:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  createCard,
  editCard,
  deleteCard,
};
