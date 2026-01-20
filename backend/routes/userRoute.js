const express = require("express").Router();

const { sendOtp, verifyOtp, resetPassword} = require("../controllers/authController");

express.post("/forgot-password/send-otp", sendOtp);
express.post("/forgot-password/verify-otp", verifyOtp);
express.post("/forgot-password/reset-password", resetPassword);

module.exports = express;