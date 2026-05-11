const AUDIENCE_SEGMENTS = ['gen_z', 'academics', 'engineers', 'liberals', 'conservatives', 'investors'];

function calculatePersuasionMap(userScores, opponentScores, topic, round) {
  const segments = {};

  for (const segment of AUDIENCE_SEGMENTS) {
    const bias = getSegmentBias(segment, topic);
    const userInfluence = calculateInfluence(userScores, segment, bias);
    const oppInfluence = calculateInfluence(opponentScores, segment, -bias);
    const total = userInfluence + oppInfluence;
    const userPercent = total > 0 ? Math.round((userInfluence / total) * 100) : 50;

    segments[segment] = {
      userPercent,
      opponentPercent: 100 - userPercent,
      swing: Math.round((userPercent - 50) * (round / 3)),
      enthusiasm: Math.min(100, Math.round(Math.abs(userPercent - 50) * 2 + 20)),
    };
  }

  const overallUser = Math.round(
    Object.values(segments).reduce((sum, s) => sum + s.userPercent, 0) / AUDIENCE_SEGMENTS.length
  );

  return {
    segments,
    overall: { userPercent: overallUser, opponentPercent: 100 - overallUser },
    momentum: overallUser > 55 ? 'user' : overallUser < 45 ? 'opponent' : 'neutral',
  };
}

function getSegmentBias(segment, topic) {
  const topicLower = (topic || '').toLowerCase();
  const biases = {
    gen_z: {
      default: 0,
      tech: 5, ai: 3, climate: 8, social: 5, gaming: 10,
    },
    academics: {
      default: 0,
      evidence: 10, research: 8, education: 5, science: 8,
    },
    engineers: {
      default: 0,
      tech: 8, ai: 5, nuclear: 5, space: 7, efficiency: 6,
    },
    liberals: {
      default: 0,
      climate: 8, ubi: 7, education: 5, privacy: 3, regulation: 5,
    },
    conservatives: {
      default: 0,
      capitalism: 8, freedom: 7, tradition: 5, market: 6,
    },
    investors: {
      default: 0,
      market: 8, tech: 5, growth: 7, roi: 8, disruption: 5,
    },
  };

  const segBiases = biases[segment] || {};
  for (const [keyword, bias] of Object.entries(segBiases)) {
    if (keyword !== 'default' && topicLower.includes(keyword)) return bias;
  }
  return segBiases.default || 0;
}

function calculateInfluence(scores, segment, bias) {
  const weights = getSegmentWeights(segment);
  const base =
    scores.logic * weights.logic +
    scores.evidence * weights.evidence +
    scores.persuasion * weights.persuasion +
    scores.emotionalAppeal * weights.emotional;

  return Math.max(0, base + bias * 5 + Math.random() * 10);
}

function getSegmentWeights(segment) {
  const weights = {
    gen_z: { logic: 0.2, evidence: 0.15, persuasion: 0.4, emotional: 0.25 },
    academics: { logic: 0.4, evidence: 0.35, persuasion: 0.15, emotional: 0.1 },
    engineers: { logic: 0.35, evidence: 0.3, persuasion: 0.2, emotional: 0.15 },
    liberals: { logic: 0.25, evidence: 0.2, persuasion: 0.3, emotional: 0.25 },
    conservatives: { logic: 0.3, evidence: 0.25, persuasion: 0.25, emotional: 0.2 },
    investors: { logic: 0.3, evidence: 0.3, persuasion: 0.25, emotional: 0.15 },
  };
  return weights[segment] || { logic: 0.25, evidence: 0.25, persuasion: 0.25, emotional: 0.25 };
}

function generateAudienceReactions(persuasionMap, round) {
  const reactions = [];
  const reactionTypes = [
    { emoji: '🔥', text: 'That was fire!' },
    { emoji: '💀', text: 'Absolutely destroyed!' },
    { emoji: '🧠', text: 'Big brain argument' },
    { emoji: '🤔', text: 'Hmm, interesting point...' },
    { emoji: '👏', text: 'Well said!' },
    { emoji: '💯', text: 'Facts!' },
    { emoji: '🎯', text: 'Bullseye!' },
    { emoji: '⚡', text: 'Electric!' },
    { emoji: '🪦', text: 'RIP that argument' },
    { emoji: '📚', text: 'Do your research!' },
  ];

  const numReactions = 2 + Math.floor(Math.random() * 4);
  for (let i = 0; i < numReactions; i++) {
    const reaction = reactionTypes[Math.floor(Math.random() * reactionTypes.length)];
    const segment = AUDIENCE_SEGMENTS[Math.floor(Math.random() * AUDIENCE_SEGMENTS.length)];
    reactions.push({
      ...reaction,
      segment,
      timestamp: new Date().toISOString(),
    });
  }

  return reactions;
}

module.exports = { calculatePersuasionMap, generateAudienceReactions };
