const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET;
if (!secret || !secret.trim() || (process.env.NODE_ENV === 'production' && Buffer.byteLength(secret) < 32)) {
  throw new Error('Configure JWT_SECRET before starting the API. Production requires at least 32 bytes.');
}

const options = { issuer: 'pureprotocol-api', audience: 'pureprotocol-store' };

function signToken(id) {
  return jwt.sign({ user: { id } }, secret, { ...options, algorithm: 'HS256', expiresIn: '8h' });
}

function verifyToken(token) {
  const payload = jwt.verify(token, secret, { ...options, algorithms: ['HS256'], maxAge: '8h' });
  if (typeof payload.user?.id !== 'string' || !payload.user.id || typeof payload.exp !== 'number') {
    throw new Error('Invalid token claims');
  }
  return payload.user;
}

module.exports = { signToken, verifyToken };
