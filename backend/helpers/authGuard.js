const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;
const authGuard = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false,
            message: 'Authorization token missing' });
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
<<<<<<< HEAD:backend/helpers/AuthGuard.js
        req.user = {
            id: decoded.id,
            role: decoded.role
        }
=======
        req.user = decoded;
        req.user = {
            id: decoded.user_id,
            role: decoded.role
        };
>>>>>>> 807472bfdc7672acb3da865c3a4063c474e6d822:backend/helpers/authGuard.js
        next();
    } catch (error) {
        return res.status(401).json({ success: false,
            message: 'Invalid or expired token' });
    }
};
module.exports = authGuard;