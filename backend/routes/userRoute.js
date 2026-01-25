const { loginUser } = require("../controllers/auth/authController");
const { changePassword, getAllUsers } = require("../controllers/userController");
const authGuard = require("../helpers/authguard");
const isAdmin = require("../helpers/isAdmin");

const express = require("express").Router();

express.post("/login", loginUser)


express.put("/changepassword",authGuard, changePassword);
express.get("/viewallusers",authGuard,isAdmin, getAllUsers)

module.exports = express;