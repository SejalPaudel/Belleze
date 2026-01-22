const express = require('express');
const router = express.Router();

// 1. Check your Controller import
const userController = require('../controllers/userController');

// 2. Check your Guard import (Since it's module.exports = authGuard)
// const authGuard = require('../helpers/authGuard'); 

// 3. Make sure BOTH authGuard AND userController.changePassword are functions
// If either is missing, it will throw the "argument handler must be a function" error
router.post('/change-password', userController.changePassword);

module.exports = router;