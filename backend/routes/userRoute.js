const { loginUser, registerUser } = require("../controllers/auth/authController");
const { getUserProfile, updateUserProfile } = require("../controllers/userController");
const protect = require("../helpers/profile");
const express = require("express").Router();

express.post("/login", loginUser)
express.post("/register", registerUser)
express.get("/profile",protect,getUserProfile);
express.put("/profile",protect, updateUserProfile);

module.exports = express;