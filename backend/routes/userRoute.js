const { loginUser, registerUser, sendOtp, verifyOtp, resetPassword } = require("../controllers/auth/authController");
const { changePassword, getUserProfile, updateUserProfile, deleteMyAccount } = require("../controllers/userController");

const express = require("express").Router();


express.post("/login", loginUser)
express.post("/register", registerUser)
express.get("/profile",protect,getUserProfile);
express.put("/profile",protect, updateUserProfile);


express.put("/change-password",authGuard , changePassword);


express.post("/forgotpassword/sendotp", sendOtp);
express.post("/forgotpassword/verifyotp", verifyOtp);
express.put("/forgotpassword/resetpassword", resetPassword);

express.delete("/deleteuser", authGuard, deleteMyAccount);

module.exports = express;