<<<<<<< HEAD
const { 
  saveProduct, 
  getProductDetails, 
  getRelatedProducts, 
  getAllProducts 
} = require("../controllers/productController");

const express = require("express").Router();
const multer = require("multer");
const path = require("path");

// --- Define Multer Logic right here so you don't need an external file ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });
const uploadProductImages = upload.fields([
  { name: "thumbnail", maxCount: 1 }, 
  { name: "images", maxCount: 10 },
]);

// POST - Save product with images
express.post("/saveProduct", uploadProductImages, saveProduct);

// GET - Get all products
express.get("/getAllProducts", getAllProducts);

// GET - Get single product details
express.get("/getDetails/:id", getProductDetails);

// GET - Get related products
express.get("/getRelated", getRelatedProducts);
=======
const { getAllProducts, getCategories } = require("../controllers/productController");
const { searchProducts } = require("../controllers/searchController");

const express = require("express").Router();

express.get("/search", searchProducts)
//for dashboard(fetch)
express.get("/getallproducts", getAllProducts)
express.get("/getcategories", getCategories)
>>>>>>> 28a82d81722b20708b24bbac7c6f4dd78336cc5e

module.exports = express;