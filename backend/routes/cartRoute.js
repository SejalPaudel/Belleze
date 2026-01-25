const {getCartByUser } = require("../controllers/cartController");
const authGuard = require("../helpers/authguard");

const express = require("express").Router();

// Route to get all cart items for a specific user
express.get("/getCart",authGuard, getCartByUser,);

module.exports = express;