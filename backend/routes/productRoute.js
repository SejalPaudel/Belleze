const { addProduct, getAllProducts,updateProduct } = require("../controllers/productController");

const express = require("express").Router();

const uploadProductImages = require("../helpers/multer");
const authGuard = require("../helpers/authguard");
const isAdmin = require("../helpers/isAdmin");

express.post("/addproduct",authGuard,isAdmin,uploadProductImages,addProduct);
express.get("/getProducts",getAllProducts);
express.put("/updateProduct",authGuard,isAdmin,uploadProductImages,updateProduct);

module.exports=express;