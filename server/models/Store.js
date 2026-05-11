const { v4: uuidv4 } = require('uuid');

const users = new Map();
const debates = new Map();
const leaderboard = [];

const defaultUser = {
  id: 'user-default',
  username: 'Challenger',
  elo: 1200,
  rank: 'Rhetorician',
  wins: 0,
  losses: 0,
  draws: 0,
  totalDebates: 0,
  fallaciesDetected: 0,
  bestScore: 0,
  debateHistory: [],
  faction: null,
  createdAt: new Date().toISOString(),
};

users.set(defaultUser.id, defaultUser);

function getUser(id) {
  return users.get(id) || defaultUser;
}

function updateUser(id, updates) {
  const user = getUser(id);
  const updated = { ...user, ...updates };
  users.set(id, updated);
  return updated;
}

function createDebate(config) {
  const debate = {
    id: uuidv4(),
    topic: config.topic,
    mode: config.mode,
    opponentId: config.opponentId,
    userId: config.userId || 'user-default',
    status: 'active',
    messages: [],
    scores: {
      user: { logic: 0, evidence: 0, persuasion: 0, consistency: 0, emotionalAppeal: 0, total: 0 },
      opponent: { logic: 0, evidence: 0, persuasion: 0, consistency: 0, emotionalAppeal: 0, total: 0 },
    },
    fallacies: [],
    audienceReactions: [],
    persuasionHistory: [],
    round: 1,
    maxRounds: config.maxRounds || 6,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  debates.set(debate.id, debate);
  return debate;
}

function getDebate(id) {
  return debates.get(id);
}

function updateDebate(id, updates) {
  const debate = debates.get(id);
  if (!debate) return null;
  const updated = { ...debate, ...updates, updatedAt: new Date().toISOString() };
  debates.set(id, updated);
  return updated;
}

function getLeaderboard() {
  return Array.from(users.values())
    .sort((a, b) => b.elo - a.elo)
    .slice(0, 50);
}

module.exports = {
  getUser,
  updateUser,
  createDebate,
  getDebate,
  updateDebate,
  getLeaderboard,
  users,
  debates,
};
