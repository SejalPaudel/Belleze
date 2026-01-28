const { loginUser, registerUser, sendOtp, verifyOtp, resetPassword } = require("../controllers/auth/authController");
const { getUserProfile, updateUserProfile, changePassword, deleteMyAccount, getAllUsers } = require("../controllers/userController");
const authGuard = require("../helpers/authGuard");
const isAdmin = require("../helpers/isAdmin");
const protect = require("../helpers/protect");
const express = require("express").Router();
const uploadProfileImage = require("../helpers/uploadProfile");


express.post("/login", loginUser)
express.post("/register", registerUser)
express.get("/profile", protect, getUserProfile);
express.put("/profile", protect, uploadProfileImage,updateUserProfile);


<<<<<<< HEAD
=======
express.post("/forgotpassword/sendotp", sendOtp);
express.post("/forgotpassword/verifyotp", verifyOtp);
express.put("/forgotpassword/resetpassword", resetPassword);

express.delete("/deleteuser", authGuard, deleteMyAccount);
express.put("/changepassword",authGuard, changePassword);
// express.get("/viewallusers",authGuard,isAdmin, getAllUsers)

>>>>>>> bf97249913c63ea0c994f05eb49270c38dd74b7f
module.exports = express;