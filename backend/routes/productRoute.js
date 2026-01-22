const { getAllProducts, getCategories, addProduct, updateProduct} = require("../controllers/productController");
const { searchProducts } = require("../controllers/searchController");

const express = require("express").Router();
const uploadProductImages = require("../helpers/multer");
const authGuard = require("../helpers/authguard");
const isAdmin = require("../helpers/isAdmin");

express.get("/search", searchProducts)
//for dashboard(fetch)
express.get("/getallproducts", getAllProducts)
express.get("/getcategories", getCategories)
express.post("/addproduct",authGuard,isAdmin,uploadProductImages,addProduct);
express.put("/updateProduct/:id",authGuard,isAdmin,uploadProductImages,updateProduct);

module.exports = express;