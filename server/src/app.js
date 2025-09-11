const express = require("express");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser")
const cors = require("cors")

const authRoutes = require("./routes/authRoutes");
const boardRoutes = require("./routes/boardRoutes")
const columnRoutes = require("./routes/columnRoutes")
const cardRoutes = require("./routes/cardRoutes")

const app = express(); 

app.use(bodyParser.json()); 
app.use(cookieParser());
app.use(express.json());

app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// user routes 
app.use("/auth", authRoutes )

//board routes
app.use("/board", boardRoutes)

// collumn routes. 
app.use("/column", columnRoutes)

// card routes
app.use("/card", cardRoutes)

app.listen(8000, () => {
    console.log("server runnig at port 8000"); 
})