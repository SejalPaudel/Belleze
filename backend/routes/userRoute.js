const { loginUser, registerUser } = require("../controllers/auth/authController");

const express = require("express").Router();

express.post("/login", loginUser)
express.post("/register", registerUser)

module.exports = express;