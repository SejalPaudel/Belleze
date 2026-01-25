
const { addProduct, getAllProducts,updateProduct, saveProduct, getProductDetails, getRelatedProducts, getCategories, deleteProduct } = require("../controllers/productController");
const { searchProducts } = require("../controllers/searchController");
const authGuard = require("../helpers/authGuard");

const express = require("express").Router();

const uploadProductImages = require("../helpers/multer");
const isAdmin = require("../helpers/isAdmin");
const {getProductById} = require("../controllers/productController");
express.get("/getProducts",getAllProducts);

express.post("/saveProduct", saveProduct);
express.get("/getDetails/:id", getProductDetails);
express.get("/getRelated", getRelatedProducts);

express.get("/search", searchProducts)
//for dashboard(fetch)
express.get("/getallproducts", getAllProducts)
express.get("/getcategories", getCategories)
express.post("/addproduct",authGuard,isAdmin,uploadProductImages,addProduct);
express.put("/updateProduct/:id",authGuard,isAdmin,uploadProductImages,updateProduct);
express.get("/getProductById/:id", getProductById);
module.exports = express;