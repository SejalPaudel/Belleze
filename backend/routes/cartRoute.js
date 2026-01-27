const { addToCart, getCartByUser, viewCart, updateCartQuantity, clearCart } = require("../controllers/cartController");
const authGuard = require("../helpers/authGuard");

const express = require("express").Router();

// Route to add an item to the cart
express.post("/add", authGuard,addToCart);

// Route to get all cart items for a specific user
express.get("/get/:userId", getCartByUser);
express.get("/getCart", authGuard, getCartByUser);

express.get("/", viewCart);

express.put("/updatecart/:productId",authGuard, updateCartQuantity);
express.delete("/clearcart",authGuard, clearCart);
module.exports = express;