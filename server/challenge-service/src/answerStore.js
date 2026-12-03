const crypto = require('crypto');

const pending = new Map();
const TTL_MS = 2 * 60 * 1000;

function create(puzzle) {
  const challengeId = crypto.randomUUID();
  pending.set(challengeId, {
    fish: puzzle.fish,
    chest: puzzle.chest,
    expiresAt: Date.now() + TTL_MS,
  });
  return challengeId;
}

function peek(challengeId) {
  const entry = pending.get(challengeId);
  if (!entry || Date.now() > entry.expiresAt) return null;
  return { fish: entry.fish };
}

function verify(challengeId, answer) {
  const entry = pending.get(challengeId);
  if (!entry) return { status: 'not_found' };
  if (Date.now() > entry.expiresAt) {
    pending.delete(challengeId);
    return { status: 'expired' };
  }

  pending.delete(challengeId);
  const correct = Number(answer) === entry.fish;
  return { status: 'ok', correct, correctAnswer: entry.fish, chest: entry.chest };
}

// reap expired entries
setInterval(() => {
  const now = Date.now();
  for (const [id, entry] of pending) {
    if (now > entry.expiresAt) pending.delete(id);
  }
}, 30 * 1000).unref();

module.exports = { create, verify, peek };
