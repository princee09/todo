const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // Get token from the Authorization header
  const token = req.header('Authorization')?.replace('Bearer ', '');

  // Check if no token is provided
  if (!token) {
    return res.status(401).json({ message: 'Auth required. No token provided.' });
  }

  // Verify the token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Add the user payload (id, username) from the token to the request object
    req.user = decoded.user;
    next(); // Token is valid, proceed to the next function (the route handler)
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
};