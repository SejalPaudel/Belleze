const { getAllProducts, getCategories,getProductDetails,getRelatedProducts, getProducts } = require("../controllers/productController");
const { searchProducts } = require("../controllers/searchController");


const express = require("express").Router();

express.get("/productdetails/:id", getProductDetails);
express.get("/getRelated", getRelatedProducts);


express.get("/search", searchProducts)
//for dashboard(fetch)
express.get("/getallproducts", getAllProducts)
express.get("/getcategories", getCategories)

module.exports = express;