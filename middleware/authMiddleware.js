const jwt = require('jsonwebtoken');

// Middleware to verify the JWT token
exports.verifyToken = (req, res, next) => {
    // Get token from header (usually format: Bearer <token>)
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    // Reject if no token is provided [cite: 55, 79]
    if (!token) {
        return res.status(403).json({ error: 'No token provided. Access denied.' });
    }

    try {
        // Verify token using the secret key from .env
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Identify the logged-in user and store data for the next step [cite: 52]
        req.user = decoded;
        next();
    } catch (error) {
        // Reject if token is invalid or expired [cite: 55, 79]
        return res.status(401).json({ error: 'Invalid or expired token.' });
    }
};

// Middleware to authorize specific roles [cite: 12, 104]
exports.authorizeRole = (roles) => {
    return (req, res, next) => {
        // Check if user's role is in the allowed list [cite: 67]
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Unauthorized! You do not have the required permissions.' }); // [cite: 79, 127]
        }
        next();
    };
};