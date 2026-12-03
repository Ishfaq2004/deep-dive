// jwt signing/verifying, shared by identity-service and game-service
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'deep-dive-dev-secret-change-me';

function signToken(user) {
  return jwt.sign(
    { sub: user.id, username: user.username, isGuest: !!user.is_guest },
    JWT_SECRET,
    { expiresIn: '12h' }
  );
}

function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET); // throws if invalid/expired
}

module.exports = { signToken, verifyToken, JWT_SECRET };
