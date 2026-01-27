const Cart = require('../models/cartModel');
const Product = require('../models/productModel');


// 2. Get all cart entries for a specific user
const getCartByUser = async (req, res) => {
    try {
        const userId = req.user.id;
        const cartItems = await Cart.findAll({
            where: { user_id: userId },
            include: [
                {
                    model: Product,
                    attributes: ["product_id", "name", "price", "thumbnail", "stock"],
                },
            ],
        });
        res.status(200).json({
            success: true,
            cartItems,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};




module.exports = {
    getCartByUser
};