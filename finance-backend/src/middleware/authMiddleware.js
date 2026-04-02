const jwt = require('jsonwebtoken');

// 1. Verify if the user is logged in
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];

    if (!token) {
        return res.status(403).json({ error: 'A token is required for authentication' });
    }

    try {
        // Bearer <token> format handling
        const decoded = jwt.verify(token.split(" ")[1] || token, process.env.JWT_SECRET);
        req.user = decoded; // Attach user info (id, role) to the request
    } catch (err) {
        return res.status(401).json({ error: 'Invalid Token' });
    }
    return next();
};

// 2. Check if the user has the required role
const requireRole = (roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Access denied: Insufficient permissions' });
        }
        next();
    };
};

module.exports = { verifyToken, requireRole };