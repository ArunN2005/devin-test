const express = require('express');
const router = express.Router();
const { getUser, updateUser } = require('../models/Store');
const { getRank, getProgressToNextRank } = require('../services/eloService');

router.get('/:id', (req, res) => {
  const user = getUser(req.params.id);
  const rank = getRank(user.elo);
  const progress = getProgressToNextRank(user.elo);
  res.json({ ...user, rankInfo: rank, rankProgress: progress });
});

router.patch('/:id', (req, res) => {
  const { username, faction } = req.body;
  const updates = {};
  if (username) updates.username = username;
  if (faction) updates.faction = faction;
  const user = updateUser(req.params.id, updates);
  res.json(user);
});

module.exports = router;
