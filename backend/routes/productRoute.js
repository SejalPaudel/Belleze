const { getAllProducts, getCategories,saveProduct,getProductDetails,getRelatedProducts, getProducts, getAllProductsList } = require("../controllers/productController");
const { searchProducts } = require("../controllers/searchController");


const express = require("express").Router();

express.get("/getDetails/:id", getProductDetails);
express.get("/getRelated", getRelatedProducts);
express.get("/getproducts", getProducts);
express.get("/getallproductslist", getAllProductsList);



express.get("/search", searchProducts)
//for dashboard(fetch)
express.get("/getallproducts", getAllProducts)
express.get("/getcategories", getCategories)

module.exports = express;