const { addProduct, getProducts, getProductById, updateProduct, deleteProduct } = require("../controllers/productController");

const express = require("express").Router();

express.post("/addproduct",addProduct);
express.get("/getProducts",getProducts);
express.get("/getProductById",getProductById);
express.get("/updateProduct",updateProduct);
express.delete("/deleteProduct",deleteProduct)

module.exports=express;