const Product = require("../models/productModel");


//for dashboard
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.findAll({
            order: [["createdAt", "DESC"]],
        });

        res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            results: products,
        });

    } catch (error) {
        console.error(" getAllProducts error:", error);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


//for dashboard (categories and getallproducts)
const getCategories =async (req, res) => {
   try {
    const categories = await Product.findAll({
      attributes: ['category'],
      group: ['category']
    });

    res.status(200).json({
      success: true,
      data: categories
    });

  } catch (error) {
    console.error("getCategories error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
}

const addProduct = async (req, res) => {
  try {
    console.log("req.user", req.user)
    console.log("req.body", req.body)
    console.log("req.files", req.files)
    const { name, category, description, price, oldPrice, stock, ingredients, howToUse } = req.body;

    if (!name || !description || !price || !stock ) {
      return res.status(400).json({ 
        success: false, 
        message: "Name, description, price, stock, and thumbnail are required" 
      });
    }

    // Single image
    const thumbnail = `/uploads/${req.files.thumbnail[0].filename}`;

    // Multiple images
    const images = req.files?.images ? req.files.images.map(f => `/uploads/${f.filename}`) : [];

    const product = await Product.create({
      name,
      category: category || "Beauty & Cosmetics",
      description,
      price: Number(price),
      oldPrice: oldPrice ? Number(oldPrice) : null,
      stock: Number(stock),
      ingredients,
      howToUse,
      thumbnail,
      images,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product
    });
  } catch (error) {
    console.error("addProduct error:", error); 
    return res.status(500).json({ success: false, error: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const thumbnail = req.files?.thumbnail
      ? `/uploads/${req.files.thumbnail[0].filename}`
      : product.thumbnail;

    const images = req.files?.images?.length
      ? req.files.images.map(file => `/uploads/${file.filename}`)
      : product.images;

    await product.update({
      ...req.body,
      thumbnail,
      images,
    });

    res.json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error("updateProduct error:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
    getAllProducts,
    getCategories,
    addProduct,
    updateProduct
};
