const User = require("../models/userModel.js");
const bcrypt = require('bcrypt');

const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // Validation
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "current password, and new password are required",
      });
    }

    if (newPassword.length<6){
      return res.status(400).json({
        success:false,
        message:"New password must be at least 6 characters long",

      });
    }

    const userId = req.user.id;
    


    // Find user
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "The current password you entered is incorrect",
      });
    }

    if (currentPassword === newPassword){
      return res.status(400).json({
        success:false,
        message: "New password must be different from current password",

      });
    }

    // Hash new password and save
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "server error while changing password" ,
    });
  }
};


const getAllUsers = async (req, res) => {
  try {
  
    const targetRole = req.query.role; 

    let filter = {};
    if (targetRole) {
      filter.role = targetRole; 
    }

    const users = await User.findAll({
      where: filter,
      attributes: { exclude: ["password"] },
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve users",
      error: error.message,
    });
  }
};

module.exports = {
  changePassword,getAllUsers
};