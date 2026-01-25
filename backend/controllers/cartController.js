const Cart = require('../models/cartModel');
const Product = require('../models/productModel');


// 2. Get all cart entries for a specific user
const getCartByUser = async (req, res) => {
    try {
        const userId  = req.user.id;
        const cartItems = await Cart.findAll({
            where: { user_id: userId },
            include: [{ 
                model: Product,
                attributes: ['productName', 'productPrice', 'productImage'] 
            }]
        });

        const totalAmount = cartItems.reduce((acc, item) => {
            return acc + (item.Product.productPrice * item.quantity);
        }, 0);

        res.status(200).json({ success: true, cartItems, totalAmount: totalAmount.toFixed(2)});
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


module.exports = {
    getCartByUser
};