const express = require("express") 

const {createBoard, editBoard, deleteBoard} = require("../controllers/boardController")

const router = express.Router(); 

router.post("/create", createBoard);
router.put("/edit/:id", editBoard);
router.delete("/delete/:id", deleteBoard);

module.exports = router; 