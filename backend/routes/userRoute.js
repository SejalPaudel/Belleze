const { loginUser } = require("../controllers/auth/authController");

const express = require("express").Router();

express.post("/login", loginUser)

module.exports = express;