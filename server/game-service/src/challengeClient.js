const BASE_URL = process.env.CHALLENGE_SERVICE_URL || 'http://localhost:4710';

async function getChallenge() {
  const res = await fetch(`${BASE_URL}/challenge`);
  if (!res.ok) throw new Error(`challenge-service /challenge failed: ${res.status}`);
  return res.json();
}

async function submitAnswer(challengeId, answer) {
  const res = await fetch(`${BASE_URL}/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ challengeId, answer }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw Object.assign(new Error(body.error || 'answer_failed'), { status: res.status });
  }
  return res.json();
}

async function peekChallenge(challengeId) {
  const res = await fetch(`${BASE_URL}/internal/peek/${challengeId}`);
  if (!res.ok) return null;
  return res.json();
}

module.exports = { getChallenge, submitAnswer, peekChallenge };
