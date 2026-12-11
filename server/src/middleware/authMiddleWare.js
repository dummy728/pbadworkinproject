
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'rahasia_development';

// 1. Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      message: 'Access denied. Token is missing.'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token.'
    });
  }
};


// 2. Authorization middleware
const authorizeRole = (...allowedRoles) => {
  return (req, res, next) => {

    // Make sure the user has been authenticated first
    if (!req.user) {
      return res.status(401).json({
        message: 'Authentication required.'
      });
    }

    // Check whether the user's role is allowed
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'You do not have permission to access this resource.'
      });
    }

    next();
  };
};


module.exports = {
  authenticateToken,
  authorizeRole
};
