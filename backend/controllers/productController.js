const Product = require("../models/productModel.js");
const { Op } = require("sequelize"); // Needed for the Related Products filter

// 1. STORY: Add-to-cart & Stock Management (Save/Admin side)
const saveProduct = async (req, res) => {
  try {
    const { name, brand, description, price, originalPrice, stockCount, category } = req.body;

    const thumbnail = req.files['thumbnail'] ? req.files['thumbnail'][0].filename : null;
    const images = req.files['images'] ? req.files['images'].map(file => file.filename).join(",") : "";

    const product = await Product.create({
      name, brand, description, price, originalPrice, stockCount, category, thumbnail, images
    });

    return res.status(201).json({ success: true, product });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// 2. STORY: User sees images clearly & Page displays full description
const getProductDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const entry = await Product.findByPk(id);

    if (!entry) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const product = entry.toJSON();
    const baseUrl = "http://localhost:5000/uploads/";
    
    // Formatting for the "User sees images clearly" story
    product.thumbnail = `${baseUrl}${product.thumbnail}`;
    product.gallery = product.images 
      ? product.images.split(",").map(img => `${baseUrl}${img}`) 
      : [];

    return res.status(200).json({
      success: true,
      message: "User story: Product details, price, and stock loaded",
      product,
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// 3. STORY: Related products may be shown
const getRelatedProducts = async (req, res) => {
  try {
    const { currentProductId, category } = req.query;

    const related = await Product.findAll({
      where: {
        category: category,
        id: { [Op.ne]: currentProductId } // Story logic: Don't show the same product
      },
      limit: 4 // Story logic: Show a small selection
    });

    const baseUrl = "http://localhost:5000/uploads/";
    const formattedRelated = related.map(item => {
      const p = item.toJSON();
      p.thumbnail = `${baseUrl}${p.thumbnail}`;
      return p;
    });

    return res.status(200).json({
      success: true,
      message: "User story: Related products loaded",
      products: formattedRelated
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};


const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

module.exports = {
  saveProduct,
  getProductDetails,
  getRelatedProducts,
  getAllProducts,
};
