const { getAllProducts, getCategories, saveProduct, getProductDetails, getRelatedProducts, deleteProduct } = require("../controllers/productController");
const { searchProducts } = require("../controllers/searchController");
const authGuard = require("../helpers/authGuard");


const express = require("express").Router();



express.post("/saveProduct", saveProduct);
express.get("/getDetails/:id", getProductDetails);
express.get("/getRelated", getRelatedProducts);



express.get("/search", searchProducts)
//for dashboard(fetch)
express.get("/getallproducts", getAllProducts)
express.get("/getcategories", getCategories)
express.delete("/deleteproduct/:id",authGuard, deleteProduct)
module.exports = express;