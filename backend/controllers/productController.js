const Product = require("../models/productModel");
const ProductServices = require("../services/productServices");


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

const deleteProduct = async (req, res) => {
  const {id} = req.params;

  try {
    const deleted = await ProductServices.deleteProductById(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      })
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete product"
    })
  }
}

module.exports = {
    getAllProducts,
    getCategories,
    deleteProduct
 
};
