const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Match decoded.user_id with your Sequelize PK
    const user = await User.findByPk(decoded.user_id, {
      attributes: [
        "user_id",
        "username",
        "email",
        "phoneNumber",
        "address",
        "dob",
        "gender",
      ],
    });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Protect middleware error:", error.message);
    res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = protect;
