const { addToCart, getCartByUser, viewCart } = require("../controllers/cartController");

const express = require("express").Router();

// Route to add an item to the cart
express.post("/add", addToCart);

// Route to get all cart items for a specific user
express.get("/get/:userId", getCartByUser);

express.get("/", viewCart);

module.exports = express;