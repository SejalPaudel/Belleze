const Cart = require('../models/cartModel');
const Product = require('../models/productModel');


const addToCart = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId, quantity } = req.body;

        if (!productId || !quantity) {
            return res.status(400).json({
                success: false,
                message: "Product ID and quantity are required"
            })
        }
        const product = await Product.findByPk(productId);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        const existingItem = await Cart.findOne({
            where: {
                user_id: userId,
                product_id: productId
            }
        })

        if (existingItem) {
            const newQuantity = existingItem.quantity + quantity;
            if (newQuantity > product.stock) {
                return res.status(400).json({
                    success: false,
                    message: `Only ${product.stock} items in stock`
                });
            }
            existingItem.quantity = newQuantity;
            await existingItem.save();
            return res.status(200).json({
                success: true,
                message: `Cart updated: ${newQuantity} item(s)`
            });
        }

        if (quantity > product.stock) {
            return res.status(400).json({
                success: false,
                message: `Only ${product.stock} items in stock`
            });
        }

        await Cart.create({
            user_id: userId,
            product_id: productId,
            quantity
        });

        res.status(200).json({
            success: true,
            message: `${quantity} item(s) added to cart`
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 2. Get all cart entries for a specific user
// const getCartByUser = async (req, res) => {
//     try {
//         const { userId } = req.params;
//         const cartItems = await Cart.findAll({
//             where: { userId },
//             include: [{
//                 model: Product,
//                 attributes: ['productName', 'productPrice', 'productImage']
//             }]
//         });

//         res.status(200).json({ success: true, cartItems });
//     } catch (error) {
//         res.status(500).json({ success: false, message: error.message });
//     }
// };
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

const updateCartQuantity = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.params;
        const { quantity } = req.body;

        if (!quantity || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be at least 1"
            })
        }
        const product = await Product.findByPk(productId);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        if (quantity > product.productStock) {
            return res.status(400).json({
                success: false,
                message: `Only ${product.productStock} items in stock`
            })
        }

        const cartItem = await Cart.findOne({
            where: { user_id: userId, product_id: productId }
        });
        if (!cartItem) {
            return res.status(404).json({
                success: false,
                message: "Product not found in cart"
            })
        }

        cartItem.quantity = quantity;
        await cartItem.save();

        return res.status(200).json({
            success: true,
            message: "Cart updated successfully",
            cartItem
        });
    } catch (error) {
        console.error("Update cart error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

const clearCart = async (req, res) => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "Unauthorized: Please log in to claer cart"
            });
        }

        const userCartItems = await Cart.findAll({
            where: { user_id: userId }
        });

        if (userCartItems.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Cart is already empty"
            });
        }

        await Cart.destroy({ where: { user_id: userId } });

        return res.status(200).json({
            success: true,
            message: "Cart cleared successfully"
        });
    } catch (error) {
        console.error("Clear cart error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

// const viewCart = async (req, res) => {
//     const userId = req.user.id;

//     try {
//         const cart = await Cart.findOne({
//             where: { userId },
//             include: {
//                 model: CartItem,
//                 include: Product,
//             },
//         });

//         res.json(cart);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };


module.exports = {
    addToCart,
    getCartByUser,
    updateCartQuantity,
    clearCart,
    // viewCart
};