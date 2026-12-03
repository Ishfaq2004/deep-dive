// service-to-service auth key, checked via x-internal-key header
const crypto = require('crypto');

const INTERNAL_API_KEY = process.env.INTERNAL_API_KEY || 'deep-dive-internal-dev-key';

function isValidInternalKey(candidate) {
  if (typeof candidate !== 'string') return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(INTERNAL_API_KEY);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

module.exports = { INTERNAL_API_KEY, isValidInternalKey };
