const User = require("../models/userModel.js");
const bcrypt = require('bcrypt');

const changePassword = async (req, res) => {
  try {
    const { userId, currentPassword, newPassword } = req.body;

    // Validation
    if (!userId || !currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "User ID, current password, and new password are required",
      });
    }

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
      error: error.message,
    });
  }
};

const getUserProfile = async (req, res) => {
    try{
  res.json({
    username: req.user.username,
    email: req.user.email,
    phoneNumber: req.user.phoneNumber,
    address: req.user.address,
    dob: req.user.dob,
    gender: req.user.gender,
  });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

const updateUserProfile = async (req, res) => {
  try {
    const user = req.user; 
    const { username, email, phoneNumber, address, dob, gender } = req.body;

    user.username = username ?? user.username;
    user.email = email ?? user.email;
    user.phoneNumber = phoneNumber ?? user.phoneNumber;
    user.address = address ?? user.address;
    user.dob = dob ?? user.dob;
    user.gender = gender ?? user.gender;

    await user.save();

    res.json({
      message: "Profile updated successfully",
      username: user.username,
      email: user.email,
      phoneNumber: user.phoneNumber,
      address: user.address,
      dob: user.dob,
      gender: user.gender,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};



const deleteMyAccount = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await user.destroy(); // PERMANENT DELETE

    res.json({ message: "Account deleted permanently" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = { getUserProfile, updateUserProfile, changePassword, deleteMyAccount };