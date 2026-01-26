const { placeOrder, getOrders, getAllOrdersAdmin } = require("../controllers/orderController");
const express = require("express").Router();
const authGuard = require("../helpers/authguard");


express.post("/place", placeOrder); 
express.get("/get_allorders", getOrders); 
express.get("/get-all",authGuard,  getAllOrdersAdmin); 

module.exports = express;