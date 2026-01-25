const Product = require("../models/productModel");
const { Op } = require("sequelize"); 

const getProductDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const entry = await Product.findByPk(id);

    if (!entry) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const product = entry.toJSON();
    const baseUrl = "http://localhost:5000/uploads/";
  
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

// Related products may be shown
const getRelatedProducts = async (req, res) => {
  try {
    const { currentProductId, category } = req.query;

    const related = await Product.findAll({
      where: {
        category: category,
        id: { [Op.ne]: currentProductId }
      },
      limit: 4 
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

const getProducts = async (req, res) => {
  try {
    const entries = await Product.findAll({
      order: [["createdAt", "DESC"]], // Show newest products first
    });

    const baseUrl = "http://localhost:5000/uploads/";

    // Mapping the data to ensure the frontend gets clean image URLs
    const products = entries.map((entry) => {
      const p = entry.toJSON();
      return {
        ...p,
        thumbnail: p.thumbnail ? `${baseUrl}${p.thumbnail}` : null,
        gallery: p.images ? p.images.split(",").map(img => `${baseUrl}${img}`) : []
      };
    });

    return res.status(200).json({
      success: true,
      count: products.length,
      products: products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};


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


module.exports = {
    getProductDetails,
    getRelatedProducts,
    getProducts,
    getAllProducts,
    getCategories
 
};
