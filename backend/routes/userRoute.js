const { loginUser, registerUser, sendOtp, verifyOtp, resetPassword } = require("../controllers/auth/authController");
const { getUserProfile, updateUserProfile, changePassword } = require("../controllers/userController");
const authGuard = require("../helpers/authGuard");
const protect = require("../helpers/protect");
const express = require("express").Router();


express.post("/login", loginUser)
express.post("/register", registerUser)
express.get("/profile",protect,getUserProfile);
express.put("/profile",protect, updateUserProfile);

// express.get("/me", authGuard, getMe)
express.post("/change-password", changePassword);


express.post("/forgot-password/send-otp", sendOtp);
express.post("/forgot-password/verify-otp", verifyOtp);
express.post("/forgot-password/reset-password", resetPassword);

module.exports = express;