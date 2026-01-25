
const { addProduct, getAllProducts,updateProduct, saveProduct, getProductDetails, getRelatedProducts, getCategories, deleteProduct } = require("../controllers/productController");
const { searchProducts } = require("../controllers/searchController");
const authGuard = require("../helpers/authGuard");

const express = require("express").Router;

const uploadProductImages = require("../helpers/multer");
const isAdmin = require("../helpers/isAdmin");

express.post("/addproduct",authGuard,isAdmin,uploadProductImages,addProduct);
express.get("/getProducts",getAllProducts);
express.put("/updateProduct",authGuard,isAdmin,uploadProductImages,updateProduct);

express.post("/saveProduct", saveProduct);
express.get("/getDetails/:id", getProductDetails);
express.get("/getRelated", getRelatedProducts);

express.get("/search", searchProducts)
//for dashboard(fetch)
express.get("/getallproducts", getAllProducts)
express.get("/getcategories", getCategories)
express.post("/addproduct",authGuard,isAdmin,uploadProductImages,addProduct);
express.put("/updateProduct/:id",authGuard,isAdmin,uploadProductImages,updateProduct);

express.delete("/deleteproduct/:id",authGuard, deleteProduct)

module.exports = express;