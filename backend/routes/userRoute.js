const { loginUser, registerUser, getMe } = require("../controllers/auth/authController");
const { getUserProfile, updateUserProfile, changePassword } = require("../controllers/userController");
const authGuard = require("../helpers/authGuard");
const protect = require("../helpers/protect");
const express = require("express").Router();
const uploadProfileImage = require("../helpers/uploadProfile");

express.post("/login", loginUser)
express.post("/register", registerUser)
express.get("/profile", protect, getUserProfile);
express.put("/profile", protect, uploadProfileImage,updateUserProfile);

express.get("/me", authGuard, getMe)
express.post("/change-password", changePassword);

module.exports = express;