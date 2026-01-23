const { loginUser, getMe } = require("../controllers/auth/authController");
const { changePassword } = require("../controllers/userController");
const authGuard = require('../helpers/authGuard'); 
const express = require("express").Router();

express.post("/login", loginUser)

express.get("/me", authGuard, getMe)
express.post("/change-password", changePassword);


module.exports = express;