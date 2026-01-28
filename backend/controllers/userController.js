const User = require("../models/userModel.js");
const bcrypt = require('bcrypt');
const changePassword = async (req, res) => {
  try {
    const userId = req.user.id; 
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Current password and new password are required",
      });
    }

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (error) {
    console.error("CHANGE PASSWORD ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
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

const getUserProfile = async (req, res) => {
    try{
  res.json({
    username: req.user.username,
    email: req.user.email,
    phoneNumber: req.user.phoneNumber,
    address: req.user.address,
    dob: req.user.dob,
    gender: req.user.gender,
    profilePicture: req.user.profilePicture, 
  });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// const updateUserProfile = async (req, res) => {
//   try {
//     const user = req.user; 
//     const { username, email, phoneNumber, address, dob, gender } = req.body;

//     user.username = username ?? user.username;
//     user.email = email ?? user.email;
//     user.phoneNumber = phoneNumber ?? user.phoneNumber;
//     user.address = address ?? user.address;
//     user.dob = dob ?? user.dob;
//     user.gender = gender ?? user.gender;

//     if (req.file) {
//       user.profilePicture = `/uploads/profile/${req.file.filename}`;
//       console.log("Uploaded file path:", user.profilePicture);
//     }

//     await user.save();

//     res.json({
//       message: "Profile updated successfully",
//       username: user.username,
//       email: user.email,
//       phoneNumber: user.phoneNumber,
//       address: user.address,
//       dob: user.dob,
//       gender: user.gender,
//       profilePicture: user.profilePicture, 
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };
const updateUserProfile = async (req, res) => {
  try {
    const user = req.user;
    const { username, email, phoneNumber, address, dob, gender } = req.body;

    if (username !== undefined) user.username = username;
    if (email !== undefined) user.email = email;
    if (phoneNumber !== undefined) user.phoneNumber = phoneNumber;
    if (address !== undefined) user.address = address;
    if (dob !== undefined) user.dob = dob;
    if (gender !== undefined) user.gender = gender;

    if (req.file) {
      user.profilePicture = `/uploads/profile/${req.file.filename}`;
    }

    await user.save();

    res.json({
      success: true,
      message: "Profile updated successfully",
      user: {
        user_id: user.user_id,
        username: user.username,
        email: user.email,
        phoneNumber: user.phoneNumber,
        address: user.address,
        dob: user.dob,
        gender: user.gender,
        role: user.role,
        profilePicture: user.profilePicture,
      },
    });
  } catch (err) {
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


module.exports = { getUserProfile, updateUserProfile, changePassword, deleteMyAccount, getAllUsers};