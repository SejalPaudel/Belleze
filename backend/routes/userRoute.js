const { loginUser, sendOtp, verifyOtp, resetPassword } = require("../controllers/auth/authController");

const express = require("express").Router();


express.post("/login", loginUser)

express.post("/forgot-password/send-otp", sendOtp);
express.post("/forgot-password/verify-otp", verifyOtp);
express.post("/forgot-password/reset-password", resetPassword);

module.exports = express;