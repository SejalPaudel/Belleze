const { loginUser, registerUser, getMe } = require("../controllers/auth/authController");
const { getUserProfile, updateUserProfile, changePassword } = require("../controllers/userController");
const authGuard = require("../helpers/authGuard");
const protect = require("../helpers/protect");
const express = require("express").Router();

express.post("/login", loginUser)
express.post("/register", registerUser)
express.get("/profile",protect,getUserProfile);
express.put("/profile",protect, updateUserProfile);

express.get("/me", authGuard, getMe)
express.post("/change-password", changePassword);


module.exports = express;