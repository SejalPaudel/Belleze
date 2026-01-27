const { placeOrder, getOrders, getAllOrdersAdmin, getOrderDetails } = require("../controllers/orderController");
const express = require("express").Router();
const authGuard = require("../helpers/authGuard");


express.post("/place", placeOrder); 
express.get("/get_allorders", getOrders); 
express.get("/getorder",authGuard,getOrderDetails);
express.get("/get-all",authGuard,  getAllOrdersAdmin); 

module.exports = express;