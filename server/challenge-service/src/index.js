const express = require('express');
const { fetchPuzzle } = require('./fishApiClient');
const answerStore = require('./answerStore');

const app = express();
app.use(express.json());

app.get('/challenge', async (req, res) => {
  try {
    const puzzle = await fetchPuzzle();
    const challengeId = answerStore.create(puzzle);
    res.json({ challengeId, imageUrl: puzzle.question, source: puzzle.source });
  } catch (err) {
    console.error('[challenge-service] /challenge failed:', err);
    res.status(502).json({ error: 'puzzle_unavailable' });
  }
});

// internal: game-service uses this for the sonar ping power-up
app.get('/internal/peek/:challengeId', (req, res) => {
  const result = answerStore.peek(req.params.challengeId);
  if (!result) return res.status(404).json({ error: 'unknown_challenge' });
  res.json(result);
});

app.post('/answer', (req, res) => {
  const { challengeId, answer } = req.body || {};
  if (!challengeId || answer === undefined) {
    return res.status(400).json({ error: 'missing_fields' });
  }

  const result = answerStore.verify(challengeId, answer);
  if (result.status === 'not_found') return res.status(404).json({ error: 'unknown_challenge' });
  if (result.status === 'expired') return res.status(410).json({ error: 'challenge_expired' });

  res.json({
    correct: result.correct,
    correctAnswer: result.correctAnswer,
    chest: result.chest,
  });
});

const PORT = process.env.PORT || 4710;
if (require.main === module) {
  app.listen(PORT, () => console.log(`challenge-service listening on :${PORT}`));
}

module.exports = app;
