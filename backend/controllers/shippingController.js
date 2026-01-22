const Shipping = require("../models/shippingModel.js");

const saveShippingDetails = async (req, res) => {
  try {
    const { fullName, phone, address, city } = req.body;

   
    if (!fullName || !phone || !address || !city) {
      return res.status(400).json({
        success: false,
        message: "Full name, phone, address, and city are required",
      });
    }

    const shipping = await Shipping.create({
      fullName,
      phone,
      address,
      city,
    });

    return res.status(201).json({
      success: true,
      message: "Shipping details saved successfully",
      shipping,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const getAllShippingEntries = async (req, res) => {
  try {
    const entries = await Shipping.findAll({
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      count: entries.length,
      entries,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

module.exports = {
  saveShippingDetails,
  getAllShippingEntries,
};