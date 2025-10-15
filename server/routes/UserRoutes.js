const express = require("express");
const router = express.Router();

const { signup, login, logout } = require("../controllers/AuthController");
const { getUser } = require("../controllers/UserController");
const { refreshToken } = require("../middleware/refreshToken");
const VerifyToken = require("../middleware/VerifyToken");

// Auth routes
router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout); // ✅ no VerifyToken here

// Protected routes
router.get("/user", VerifyToken, getUser);
router.get("/refresh", refreshToken, VerifyToken, getUser);

module.exports = router;
