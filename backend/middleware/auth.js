// middleware/auth.js - protects routes so only logged-in users can use them
//
// How it works: after login, the API gives the front end a JWT (token).
// The front end sends it back on every protected request in this header:
//     Authorization: Bearer <token>
// This middleware checks that the token exists and was signed with our secret.
const jwt = require('jsonwebtoken');

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';

 
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'You must be logged in to do that' });
  }

  try {
    
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; 
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Session expired or invalid, please log in again' });
  }
}

module.exports = requireAuth;
