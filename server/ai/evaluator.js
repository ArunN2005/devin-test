function evaluateArgument(message, context) {
  const words = message.split(/\s+/);
  const wordCount = words.length;
  const sentences = message.split(/[.!?]+/).filter(Boolean);

  const hasEvidence = /\b(study|research|data|evidence|statistic|percent|survey|report|according|source|published|journal)\b/i.test(message);
  const hasLogicWords = /\b(therefore|because|since|thus|consequently|hence|implies|follows|if.*then|given that|assuming)\b/i.test(message);
  const hasExamples = /\b(for example|for instance|such as|like|consider|imagine|suppose|take the case)\b/i.test(message);
  const hasEmotional = /\b(feel|heart|suffering|pain|love|hate|fear|terrible|amazing|horrible|disgusting|beautiful|tragic)\b/i.test(message);
  const hasQuestions = (message.match(/\?/g) || []).length;
  const hasConcessions = /\b(admittedly|granted|while .* true|fair point|I agree that|you're right that|concede)\b/i.test(message);
  const hasCounterpoints = /\b(however|but|nevertheless|on the other hand|conversely|alternatively|yet|still)\b/i.test(message);

  const lengthBonus = Math.min(wordCount / 50, 1) * 15;
  const structureBonus = sentences.length >= 3 ? 10 : sentences.length >= 2 ? 5 : 0;

  let logic = 30 + lengthBonus + structureBonus;
  if (hasLogicWords) logic += 15;
  if (hasCounterpoints) logic += 10;
  if (hasConcessions) logic += 5;
  if (hasQuestions > 1) logic += 5;
  logic = Math.min(Math.round(logic + Math.random() * 10), 100);

  let evidence = 20 + lengthBonus;
  if (hasEvidence) evidence += 25;
  if (hasExamples) evidence += 15;
  evidence = Math.min(Math.round(evidence + Math.random() * 10), 100);

  let persuasion = 25 + lengthBonus + structureBonus;
  if (hasEmotional) persuasion += 10;
  if (hasExamples) persuasion += 10;
  if (hasConcessions) persuasion += 10;
  if (hasCounterpoints) persuasion += 10;
  persuasion = Math.min(Math.round(persuasion + Math.random() * 10), 100);

  let consistency = 40 + Math.random() * 30;
  if (context.previousScores && context.previousScores.length > 0) {
    const prev = context.previousScores[context.previousScores.length - 1];
    const deviation = Math.abs(logic - prev.logic);
    consistency = deviation < 20 ? consistency + 15 : consistency - 10;
  }
  consistency = Math.min(Math.round(consistency), 100);

  let emotionalAppeal = 25;
  if (hasEmotional) emotionalAppeal += 30;
  if (hasQuestions > 0) emotionalAppeal += 10;
  emotionalAppeal = Math.min(Math.round(emotionalAppeal + Math.random() * 15), 100);

  const total = Math.round((logic * 0.3 + evidence * 0.25 + persuasion * 0.25 + consistency * 0.1 + emotionalAppeal * 0.1));

  return { logic, evidence, persuasion, consistency, emotionalAppeal, total };
}

function generateVerdict(userScores, opponentScores, debate) {
  const userTotal = userScores.total;
  const oppTotal = opponentScores.total;
  const diff = userTotal - oppTotal;

  let winner, margin;
  if (Math.abs(diff) < 5) {
    winner = 'draw';
    margin = 'razor-thin';
  } else if (diff > 0) {
    winner = 'user';
    margin = diff > 20 ? 'dominant' : diff > 10 ? 'clear' : 'narrow';
  } else {
    winner = 'opponent';
    margin = Math.abs(diff) > 20 ? 'dominant' : Math.abs(diff) > 10 ? 'clear' : 'narrow';
  }

  const strengths = [];
  const weaknesses = [];

  if (userScores.logic > 70) strengths.push('Strong logical reasoning');
  if (userScores.evidence > 70) strengths.push('Well-supported with evidence');
  if (userScores.persuasion > 70) strengths.push('Highly persuasive delivery');
  if (userScores.consistency > 70) strengths.push('Consistent argumentation');

  if (userScores.logic < 40) weaknesses.push('Logic needs strengthening');
  if (userScores.evidence < 40) weaknesses.push('More evidence needed');
  if (userScores.persuasion < 40) weaknesses.push('Work on persuasive techniques');
  if (userScores.consistency < 40) weaknesses.push('Improve argument consistency');

  return {
    winner,
    margin,
    userTotal,
    opponentTotal: oppTotal,
    strengths,
    weaknesses,
    eloChange: winner === 'user' ? Math.round(15 + Math.random() * 20) :
               winner === 'opponent' ? -Math.round(10 + Math.random() * 15) : 0,
  };
}

module.exports = { evaluateArgument, generateVerdict };
