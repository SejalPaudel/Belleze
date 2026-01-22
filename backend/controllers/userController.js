const bcrypt = require('bcrypt');
const { User } = require('../database/database'); 

exports.changePassword = async (req, res) => {
    try {
        // 1. We now expect the frontend to send the userId in the request body
        const { userId, currentPassword, newPassword } = req.body;

        // Validation: Ensure userId is present
        if (!userId) {
            return res.status(400).json({ success: false, message: "User ID is required" });
        }

        // 2. Find the user in the database
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        // 3. Verify the current password
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "The current password you entered is incorrect." });
        }

        // 4. Securely hash the new password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        // 5. Update and Save to Database
        user.password = hashedPassword;
        await user.save();

        return res.status(200).json({ success: true, message: "Password updated successfully! ✅" });

    } catch (error) {
        // Detailed logging to help you see errors in your terminal
        console.error("Change Password Error:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};