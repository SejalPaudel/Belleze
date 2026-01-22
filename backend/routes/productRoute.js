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

module.exports = express;