const Cart = require('../models/cartModel');
const Product = require('../models/productModel');

// 1. Save or Add item to Cart
const addToCart = async (req, res) => {
    try {
        const { productId, quantity, userId } = req.body;
        
        let item = await Cart.findOne({ where: { userId, productId } });

        if (item) {
            item.quantity += quantity;
            await item.save();
        } else {
            item = await Cart.create({ userId, productId, quantity });
        }

        res.status(200).json({ success: true, message: "Item added to cart!" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 2. Get all cart entries for a specific user
const getCartByUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const cartItems = await Cart.findAll({
            where: { userId },
            include: [{ 
                model: Product,
                attributes: ['productName', 'productPrice', 'productImage'] 
            }]
        });

        res.status(200).json({ success: true, cartItems });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


const viewCart = async (req, res) => {
  const userId = req.user.id;

  try {
    const cart = await Cart.findOne({
      where: { userId },
      include: {
        model: CartItem,
        include: Product,
      },
    });

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
    addToCart,
    getCartByUser,
    viewCart
};