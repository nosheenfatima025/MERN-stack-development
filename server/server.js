const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
port = process.env.PORT || 3000;

const authRoutes = require("./routes/authRoutes.js");
const todoRoutes = require("./routes/todoRoutes.js");

const dotenv = require("dotenv");
dotenv.config();

const app = express();

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/todoDB");
try {
    console.log("MongoDB successfully connected!");

} catch (error) {
    console.log("MongoDB not connected!");
}

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});