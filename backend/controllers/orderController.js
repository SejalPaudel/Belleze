const Order = require("../models/orderModel.js");
const Product = require("../models/productModel.js"); 

const placeOrder = async (req, res) => {

  const t = await sequelize.transaction();

  try {
    const { fullName, phone, address, city, total_amount, order_items, payment_method } = req.body;
    const userId = req.user.id; 

    for (const item of order_items) {
      const product = await Product.findByPk(item.id || item.productId, { transaction: t });

      if (!product) {
        await t.rollback();
        return res.status(404).json({ success: false, message: `Product with ID ${item.id} not found.` });
      }

      if (product.productStock < item.quantity) {
        await t.rollback();
        return res.status(400).json({ 
          success: false, 
          message: `${product.productName} is out of stock! Only ${product.productStock} left.` 
        });
      }

      product.productStock -= item.quantity;
      await product.save({ transaction: t });
    }

    const newOrder = await Order.create({
      user_id: userId,
      fullName,
      phone,
      address,
      city,
      total_amount,
      order_items:order_items,
      payment_method,
      status: "Pending"
    }, { transaction: t });

    await t.commit();

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {

    if (t) await t.rollback();
    console.error("Order Creation Error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const userId  = req.user.id; 

    if (!userId) {
      return res.status(400).json({ success: false, message: "User ID is required" });
    }

    const orders = await Order.findAll({
      where: { user_id: userId },
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders: orders,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


const getAllOrdersAdmin = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const { status } = req.query;
    const queryCondition = {};
    if (status && status !== "History") queryCondition.status = status;

    const orders = await Order.findAll({
      where: queryCondition,
      include: [
        {
          model: User,
          as: "user",
          attributes: ["user_id", "fullName", "username", "email"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({ success: true, count: orders.length, orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};



const Order = require("../models/orderModel");

const getOrderDetails = async (req, res) => {
  try {
    const { orderId } = req.query; // ✅ query instead of params
    const userId = req.user.id;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "orderId is required",
      });
    }

    const order = await Order.findOne({
      where: {
        order_id: orderId,
        user_id: userId, // user can access only their own order
      },
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        order_id: order.order_id,
        fullName: order.fullName,
        phone: order.phone,
        address: order.address,
        city: order.city,
        status: order.status,
        total_amount: order.total_amount,
        order_items: order.order_items,
        payment_method: order.payment_method,
        payment_status: order.payment_status,
        tracking_number: order.tracking_number,
        createdAt: order.createdAt,
      },
    });
  } catch (error) {
    console.error("Get Order Details Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};




module.exports = { placeOrder, getOrders, getAllOrdersAdmin,getOrderDetails};