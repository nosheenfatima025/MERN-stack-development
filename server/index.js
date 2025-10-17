require('dotenv').config();
const express = require("express");
const app = express();
const cors = require("cors")
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const port = process.env.PORT || 5000;
const UserRoutes = require('./routes/UserRoutes');
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
    credentials: true
}));
mongoose.connect(process.env.MONGO_URI)
    .then(() => { console.log("MongoDB connected") })
    .catch((err) => { console.log(err) });

app.use(cookieParser());
app.use(express.json());
// app.use("/api", UserRoutes);
app.use("/api", UserRoutes);
app.use(express.urlencoded({ extended: true }));

app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`);
});
