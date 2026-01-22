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


const getProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



module.exports = {
    getAllProducts,
    getCategories,
    getProducts
 
};
