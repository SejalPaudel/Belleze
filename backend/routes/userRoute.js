const { loginUser, registerUser, sendOtp, verifyOtp, resetPassword } = require("../controllers/auth/authController");
const { getUserProfile, updateUserProfile, changePassword, deleteMyAccount } = require("../controllers/userController");
const authGuard = require("../helpers/authGuard");
const protect = require("../helpers/protect");
const express = require("express").Router();


express.post("/login", loginUser)
express.post("/register", registerUser)
express.get("/profile",protect,getUserProfile);
express.put("/profile",protect, updateUserProfile);

// express.get("/me", authGuard, getMe)
express.post("/change-password", changePassword);


express.post("/forgotpassword/sendotp", sendOtp);
express.post("/forgotpassword/verifyotp", verifyOtp);
express.put("/forgotpassword/resetpassword", resetPassword);

express.delete("/deleteuser", authGuard, deleteMyAccount);

module.exports = express;