const express = require('express');
const router = express.Router();
const { getLeaderboard } = require('../models/Store');
const { getRank } = require('../services/eloService');

router.get('/', (req, res) => {
  const leaderboard = getLeaderboard().map((user, index) => ({
    position: index + 1,
    id: user.id,
    username: user.username,
    elo: user.elo,
    rank: getRank(user.elo),
    wins: user.wins,
    losses: user.losses,
    draws: user.draws,
    totalDebates: user.totalDebates,
    faction: user.faction,
  }));
  res.json(leaderboard);
});

module.exports = router;
