// routes/cardRoutes.js
const express = require("express");
const { createCard, editCard, deleteCard } = require("../controllers/cardController");

const router = express.Router();

router.post("/create", createCard);       
router.put("/edit/:id", editCard);       
router.delete("/delete/:id", deleteCard);  

module.exports = router;
