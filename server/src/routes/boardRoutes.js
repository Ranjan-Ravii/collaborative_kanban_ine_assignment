const express = require("express") 

const {createBoard, editBoard, deleteBoard} = require("../controllers/boardController")
const authenticateToken = require( "../middleware/authMiddleware.js");

const router = express.Router(); 

router.post("/create", authenticateToken, createBoard);
router.put("/edit/:id",authenticateToken, editBoard);
router.delete("/delete/:id", authenticateToken, deleteBoard);

module.exports = router; 