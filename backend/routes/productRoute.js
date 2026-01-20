const { addProduct, getAllProducts,updateProduct } = require("../controllers/productController");

const express = require("express");
const router = express.Router();

const uploadProductImages = require("../helpers/multer");
const authGuard = require("../helpers/authguard");
const isAdmin = require("../helpers/isAdmin");

router.post("/addproduct",authGuard,isAdmin,uploadProductImages,addProduct);
router.put("/updateProduct/:id",authGuard,isAdmin,uploadProductImages,updateProduct);
router.get("/getProducts", getAllProducts);

module.exports = router;