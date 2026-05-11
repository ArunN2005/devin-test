function calculateEloChange(playerElo, opponentElo, result, kFactor = 32) {
  const expected = 1 / (1 + Math.pow(10, (opponentElo - playerElo) / 400));

  let score;
  if (result === 'win') score = 1;
  else if (result === 'loss') score = 0;
  else score = 0.5;

  const change = Math.round(kFactor * (score - expected));
  return change;
}

function getRank(elo) {
  if (elo >= 2000) return { name: 'Titan', icon: '👑', color: '#ffd700' };
  if (elo >= 1800) return { name: 'Demagogue', icon: '🔥', color: '#ef4444' };
  if (elo >= 1600) return { name: 'Philosopher', icon: '🏛️', color: '#f97316' };
  if (elo >= 1400) return { name: 'Tactician', icon: '🎯', color: '#8b5cf6' };
  if (elo >= 1200) return { name: 'Rhetorician', icon: '📜', color: '#3b82f6' };
  if (elo >= 1000) return { name: 'Debater', icon: '💬', color: '#22c55e' };
  return { name: 'Novice', icon: '🌱', color: '#6b7280' };
}

function getProgressToNextRank(elo) {
  const thresholds = [0, 1000, 1200, 1400, 1600, 1800, 2000];
  for (let i = thresholds.length - 1; i >= 0; i--) {
    if (elo >= thresholds[i]) {
      const next = thresholds[i + 1] || thresholds[i] + 200;
      const current = thresholds[i];
      return {
        currentThreshold: current,
        nextThreshold: next,
        progress: Math.round(((elo - current) / (next - current)) * 100),
      };
    }
  }
  return { currentThreshold: 0, nextThreshold: 1000, progress: Math.round((elo / 1000) * 100) };
}

module.exports = { calculateEloChange, getRank, getProgressToNextRank };
