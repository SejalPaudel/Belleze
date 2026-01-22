const { getAllProducts, getCategories, getProducts } = require("../controllers/productController");
const { searchProducts } = require("../controllers/searchController");

const express = require("express").Router();

express.get("/search", searchProducts)
//for dashboard(fetch)
express.get("/getallproducts", getAllProducts)
express.get("/getcategories", getCategories)
express.get("/products", getProducts);

module.exports = express;