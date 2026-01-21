const User = require("../../models/userModel.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (!user.is_active) {
            return res.status(403).json({
                message: "User account is deactivated"
            });
        }

        const isValidUser = await bcrypt.compare(password, user.password);

        if (!isValidUser) {
            return res.status(401).json({
                message: "User not found"
            });
        }
        
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({
                message: "Invalid password"
            })
        }

        const token = jwt.sign(
            {
                id: user.user_id,
                role: user.role,
                username: user.username,
                email: user.email
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            message: "User logged in successfully",
            token
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error logging in",
            error: error.message
        });
    }
};

const registerUser = async (req, res) => {
    try {
        console.log("REQUEST BODY:", req.body);
        const { username, email, password, confirmPassword, address, phoneNumber, } = req.body;

        if (!username || !email || !password || !phoneNumber) {
            return res.status(400).json({
                success:false,
                message: "All fields are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters long"
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
               success: false,
               message: "Passwords do not match",
      });
    }

        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,        
            email,
            password: hashedPassword,
            address: address || null,
            phoneNumber,
            role: "user",
            is_verified: false,
            is_active: true
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                id: user.user_id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Register error",error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    loginUser,registerUser
};
