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
    const baseUrl = "http://localhost:5000";
    product.thumbnail = product.thumbnail ? `${baseUrl}${product.thumbnail}` : null;
    product.images = Array.isArray(product.images)
      ? product.images.map(img => `${baseUrl}${img}`)
      : [];

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Related products may be shown
const getRelatedProducts = async (req, res) => {
  try {
    const { currentProductId, category } = req.query;
    const related = await Product.findAll({
      where: {
        category,
        product_id: { [Op.ne]: currentProductId },
      },
      limit: 4,
    });
    const baseUrl = "http://localhost:5000";
    const formatted = related.map(p => {
      const prod = p.toJSON();
      prod.thumbnail = prod.thumbnail ? `${baseUrl}${prod.thumbnail}` : null;
      return prod;
    });
    res.status(200).json({
      success: true,
      products: formatted,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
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
    getAllProducts,
    getCategories
 
};
