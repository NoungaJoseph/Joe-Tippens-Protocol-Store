const { verifyToken } = require('../token');

/**
 * Attaches req.user when a valid x-auth-token is provided,
 * while allowing requests without a token to proceed as guests.
 */
module.exports = function optionalAuth(req, res, next) {
  const token = req.header('x-auth-token');

  if (!token) {
    return next();
  }

  try {
    req.user = verifyToken(token);
  } catch (err) {
    return res.status(401).json({ msg: 'Token is not valid' });
  }

  return next();
};
