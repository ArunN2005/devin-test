const { createDebate, getDebate, updateDebate, getUser, updateUser } = require('../models/Store');
const { evaluateArgument, generateVerdict } = require('../ai/evaluator');
const { getOpponentResponse } = require('../ai/opponents');
const { detectFallacies } = require('../ai/fallacyDetector');
const { calculatePersuasionMap, generateAudienceReactions } = require('../ai/persuasionScorer');
const { calculateEloChange, getRank } = require('../services/eloService');

function startDebate(config) {
  const debate = createDebate(config);
  const openingResponse = getOpponentResponse(config.opponentId, {
    round: 1,
    maxRounds: debate.maxRounds,
    topic: config.topic,
  });

  const openingMessage = {
    id: `msg-${Date.now()}`,
    speaker: 'opponent',
    text: openingResponse,
    round: 1,
    timestamp: new Date().toISOString(),
  };

  debate.messages.push(openingMessage);

  const opponentScores = evaluateArgument(openingResponse, { previousScores: [] });
  debate.scores.opponent = opponentScores;

  return updateDebate(debate.id, debate);
}

function processUserMessage(debateId, message) {
  const debate = getDebate(debateId);
  if (!debate || debate.status !== 'active') return null;

  const userMessage = {
    id: `msg-${Date.now()}`,
    speaker: 'user',
    text: message,
    round: debate.round,
    timestamp: new Date().toISOString(),
  };
  debate.messages.push(userMessage);

  const previousUserScores = debate.persuasionHistory
    .filter(h => h.speaker === 'user')
    .map(h => h.scores);
  const userScores = evaluateArgument(message, { previousScores: previousUserScores });

  const runningUserScores = {
    logic: Math.round((debate.scores.user.logic * (debate.round - 1) + userScores.logic) / debate.round),
    evidence: Math.round((debate.scores.user.evidence * (debate.round - 1) + userScores.evidence) / debate.round),
    persuasion: Math.round((debate.scores.user.persuasion * (debate.round - 1) + userScores.persuasion) / debate.round),
    consistency: Math.round((debate.scores.user.consistency * (debate.round - 1) + userScores.consistency) / debate.round),
    emotionalAppeal: Math.round((debate.scores.user.emotionalAppeal * (debate.round - 1) + userScores.emotionalAppeal) / debate.round),
    total: Math.round((debate.scores.user.total * (debate.round - 1) + userScores.total) / debate.round),
  };
  debate.scores.user = runningUserScores;

  userMessage.scores = userScores;

  const userFallacies = detectFallacies(message, 'user');
  debate.fallacies.push(...userFallacies);

  const oppResponse = getOpponentResponse(debate.opponentId, {
    round: debate.round,
    maxRounds: debate.maxRounds,
    userMessage: message,
    topic: debate.topic,
  });

  const oppMessage = {
    id: `msg-${Date.now() + 1}`,
    speaker: 'opponent',
    text: oppResponse,
    round: debate.round,
    timestamp: new Date().toISOString(),
  };
  debate.messages.push(oppMessage);

  const previousOppScores = debate.persuasionHistory
    .filter(h => h.speaker === 'opponent')
    .map(h => h.scores);
  const oppScores = evaluateArgument(oppResponse, { previousScores: previousOppScores });

  const runningOppScores = {
    logic: Math.round((debate.scores.opponent.logic * (debate.round - 1) + oppScores.logic) / debate.round),
    evidence: Math.round((debate.scores.opponent.evidence * (debate.round - 1) + oppScores.evidence) / debate.round),
    persuasion: Math.round((debate.scores.opponent.persuasion * (debate.round - 1) + oppScores.persuasion) / debate.round),
    consistency: Math.round((debate.scores.opponent.consistency * (debate.round - 1) + oppScores.consistency) / debate.round),
    emotionalAppeal: Math.round((debate.scores.opponent.emotionalAppeal * (debate.round - 1) + oppScores.emotionalAppeal) / debate.round),
    total: Math.round((debate.scores.opponent.total * (debate.round - 1) + oppScores.total) / debate.round),
  };
  debate.scores.opponent = runningOppScores;
  oppMessage.scores = oppScores;

  const oppFallacies = detectFallacies(oppResponse, 'opponent');
  debate.fallacies.push(...oppFallacies);

  const persuasionMap = calculatePersuasionMap(
    debate.scores.user, debate.scores.opponent, debate.topic, debate.round
  );

  const audienceReactions = generateAudienceReactions(persuasionMap, debate.round);
  debate.audienceReactions.push(...audienceReactions);

  debate.persuasionHistory.push(
    { round: debate.round, speaker: 'user', scores: userScores },
    { round: debate.round, speaker: 'opponent', scores: oppScores }
  );

  debate.round += 1;

  if (debate.round > debate.maxRounds) {
    debate.status = 'completed';
    debate.verdict = generateVerdict(debate.scores.user, debate.scores.opponent, debate);

    const user = getUser(debate.userId);
    const eloChange = debate.verdict.eloChange;
    const newElo = Math.max(0, user.elo + eloChange);
    updateUser(debate.userId, {
      elo: newElo,
      rank: getRank(newElo).name,
      wins: user.wins + (debate.verdict.winner === 'user' ? 1 : 0),
      losses: user.losses + (debate.verdict.winner === 'opponent' ? 1 : 0),
      draws: user.draws + (debate.verdict.winner === 'draw' ? 1 : 0),
      totalDebates: user.totalDebates + 1,
      bestScore: Math.max(user.bestScore, debate.scores.user.total),
    });
  }

  return {
    debate: updateDebate(debate.id, debate),
    userScores,
    oppScores,
    userFallacies,
    oppFallacies,
    persuasionMap,
    audienceReactions,
    oppMessage,
  };
}

module.exports = { startDebate, processUserMessage };
