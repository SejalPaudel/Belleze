const Product = require("../models/productModel.js");

const addProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      description,
      price,
      oldPrice,
      stock,
      ingredients,
      howToUse,
    } = req.body;

  
    if (!name || !description || !price) {
      return res.status(400).json({
        success: false,
        message: "Name, description, and price are required",
      });
    }

    // Single image
    const thumbnail = req.files?.thumbnail
      ? `/uploads/${req.files.thumbnail[0].filename}`
      : null;

    // Multiple images
    const images = req.files?.images
      ? req.files.images.map((file) => `/uploads/${file.filename}`)
      : [];

    const product = await Product.create({
      name,
      category,           
      description,
      price,
      oldPrice,
      stock,              
      ingredients,
      howToUse,
      thumbnail,
      images,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};


const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const {
      name,
      category,
      description,
      price,
      oldPrice,
      stock,
      ingredients,
      howToUse,
    } = req.body;

    const thumbnail = req.files?.thumbnail
      ? `/uploads/${req.files.thumbnail[0].filename}`
      : product.thumbnail;

    const images = req.files?.images?.length
      ? req.files.images.map((file) => `/uploads/${file.filename}`)
      : product.images;

    await product.update({
      name: name ?? product.name,
      category: category ?? product.category,
      description: description ?? product.description,
      price: price ?? product.price,
      oldPrice: oldPrice ?? product.oldPrice,
      stock: stock ?? product.stock,
      ingredients: ingredients ?? product.ingredients,
      howToUse: howToUse ?? product.howToUse,
      thumbnail,
      images,
    });

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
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
  addProduct,
  updateProduct,
  getAllProducts,
};
