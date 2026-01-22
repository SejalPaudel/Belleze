<<<<<<< HEAD
const express = require('express');
const router = express.Router();

// 1. Check your Controller import
const userController = require('../controllers/userController');
=======
const { loginUser } = require("../controllers/auth/authController");

const express = require("express").Router();

express.post("/login", loginUser)
>>>>>>> 28a82d81722b20708b24bbac7c6f4dd78336cc5e

// 2. Check your Guard import (Since it's module.exports = authGuard)
// const authGuard = require('../helpers/authGuard'); 

// 3. Make sure BOTH authGuard AND userController.changePassword are functions
// If either is missing, it will throw the "argument handler must be a function" error
router.post('/change-password', userController.changePassword);

module.exports = router;