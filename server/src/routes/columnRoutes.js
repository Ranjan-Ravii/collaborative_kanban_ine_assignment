const express = require("express");
const { createColumn, editColumn, deleteColumn } = require("../controllers/columnController");

const router = express.Router();

router.post("/create", createColumn);
router.put("/edit/:id", editColumn);
router.delete("/delete/:id", deleteColumn);

module.exports = router;
