
const { addProduct, getAllProducts,updateProduct, getProductDetails, getRelatedProducts, getCategories, deleteProduct, getProductById, getProductsByCategory } = require("../controllers/productController");
const { searchProducts } = require("../controllers/searchController");


const express = require("express").Router();
const uploadProductImages = require("../helpers/multer");
const isAdmin = require("../helpers/isAdmin");
const authGuard = require("../helpers/authGuard");

express.post("/addproduct",authGuard,isAdmin,uploadProductImages,addProduct);
express.get("/getProducts",getAllProducts);

// express.get("/getDetails/:id", getProductDetails);
express.get("/productdetails/:id", getProductDetails);
express.get("/getRelated", getRelatedProducts);

express.get("/search", searchProducts)
//for dashboard(fetch)
express.get("/getallproducts", getAllProducts)
express.get("/getcategories", getCategories)
express.get("/getproductsbycategory/:category", getProductsByCategory);

express.put("/updateProduct/:id",authGuard,isAdmin,uploadProductImages,updateProduct);
express.get("/getProductById/:id", getProductById);
express.delete("/deleteproduct/:id",authGuard,isAdmin, deleteProduct)
module.exports = express;