const { saveShippingDetails, getAllShippingEntries } = require("../controllers/shippingController");

const express = require("express").Router();
// const authGuard = require("../helpers/authguard");


express.post("/saveShipping", saveShippingDetails);


express.get("/getAllShipping", getAllShippingEntries);

module.exports = express;