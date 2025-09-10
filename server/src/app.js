const express = require("express");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/authRoutes");
const boardRoutes = require("./routes/boardRoutes")
const columnRoutes = require("./routes/collumnRoutes")

const app = express(); 

app.use(bodyParser.json()); 
app.use(express.json());

// user routes 
app.use("/auth", authRoutes )

//board routes
app.use("/board", boardRoutes)

// collumn routes. 
app.use("/collumn", columnRoutes)

app.listen(8000, () => {
    console.log("server runnig at port 8000"); 
})