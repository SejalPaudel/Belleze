const { loginUser } = require("../controllers/auth/authController");
const { changePassword } = require("../controllers/userController");

const express = require("express").Router();

express.post("/login", loginUser)


// const authGuard = require('../helpers/authGuard'); 

express.post("/change-password", changePassword);


module.exports = express;