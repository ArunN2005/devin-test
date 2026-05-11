const express = require('express');
const router = express.Router();
const { startDebate, processUserMessage } = require('../services/debateService');
const { getDebate } = require('../models/Store');

router.post('/start', (req, res) => {
  try {
    const { topic, mode, opponentId, maxRounds } = req.body;
    if (!topic || !opponentId) {
      return res.status(400).json({ error: 'Topic and opponentId are required' });
    }
    const debate = startDebate({ topic, mode: mode || 'casual', opponentId, maxRounds });
    res.json(debate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/:id/message', (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }
    const result = processUserMessage(req.params.id, message);
    if (!result) {
      return res.status(404).json({ error: 'Debate not found or already completed' });
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', (req, res) => {
  const debate = getDebate(req.params.id);
  if (!debate) {
    return res.status(404).json({ error: 'Debate not found' });
  }
  res.json(debate);
});

module.exports = router;
