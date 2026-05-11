const FALLACY_PATTERNS = [
  {
    type: 'AD_HOMINEM',
    name: 'Ad Hominem',
    patterns: [
      /\byou('re| are) (stupid|dumb|ignorant|wrong|biased|uneducated|naive|clueless)\b/i,
      /\bpeople like you\b/i,
      /\bof course (you|someone like you) would say\b/i,
      /\btypical (of|for)\b/i,
      /\byou clearly (don't|do not) understand\b/i,
      /\byou('re| are) just\b/i,
    ],
    severity: 'high',
  },
  {
    type: 'STRAWMAN',
    name: 'Strawman',
    patterns: [
      /\bso (you're|you are) saying\b/i,
      /\byou('re| are) basically arguing\b/i,
      /\bwhat you really mean is\b/i,
      /\bthat's like saying\b/i,
      /\bby that logic\b/i,
    ],
    severity: 'medium',
  },
  {
    type: 'FALSE_DILEMMA',
    name: 'False Dilemma',
    patterns: [
      /\beither .+ or\b/i,
      /\byou('re| are) either .+ or\b/i,
      /\bthere('s| is) only two (options|choices|ways)\b/i,
      /\bit's (either|simple|black and white)\b/i,
      /\byou have to choose\b/i,
    ],
    severity: 'medium',
  },
  {
    type: 'CIRCULAR',
    name: 'Circular Reasoning',
    patterns: [
      /\bbecause (it is|it's|that's) (true|right|correct|the way it is)\b/i,
      /\bit('s| is) (true|right) because (it is|it's)\b/i,
      /\beveryone knows\b/i,
      /\bit('s| is) (obvious|self-evident|undeniable)\b/i,
    ],
    severity: 'high',
  },
  {
    type: 'APPEAL_EMOTION',
    name: 'Appeal to Emotion',
    patterns: [
      /\bthink of the children\b/i,
      /\bhow would you feel if\b/i,
      /\bimagine if (your|this happened to)\b/i,
      /\bdon't you care about\b/i,
      /\bany (decent|reasonable|moral) person\b/i,
    ],
    severity: 'low',
  },
  {
    type: 'SLIPPERY_SLOPE',
    name: 'Slippery Slope',
    patterns: [
      /\bnext thing you know\b/i,
      /\bwhere does it (end|stop)\b/i,
      /\bsoon (we'll|they'll|everyone will)\b/i,
      /\bthis will (inevitably|eventually|ultimately) lead to\b/i,
      /\bopen(s|ing) the (door|floodgates)\b/i,
    ],
    severity: 'medium',
  },
  {
    type: 'BANDWAGON',
    name: 'Bandwagon',
    patterns: [
      /\beveryone (knows|agrees|thinks|believes)\b/i,
      /\bmost people\b/i,
      /\bmillions of people (can't|cannot) be wrong\b/i,
      /\bit's (common knowledge|widely accepted|universally agreed)\b/i,
      /\bno one (disputes|questions|disagrees)\b/i,
    ],
    severity: 'low',
  },
  {
    type: 'RED_HERRING',
    name: 'Red Herring',
    patterns: [
      /\bbut what about\b/i,
      /\bthe real (issue|problem|question) is\b/i,
      /\blet's talk about .+ instead\b/i,
      /\bthat's not (even|really) the (point|issue|question)\b/i,
    ],
    severity: 'medium',
  },
  {
    type: 'AUTHORITY',
    name: 'Appeal to Authority',
    patterns: [
      /\b(experts|scientists|doctors|studies) (say|show|prove|agree)\b/i,
      /\baccording to\b.*\bwe should\b/i,
      /\b(einstein|hawking|aristotle) (said|believed|argued)\b/i,
    ],
    severity: 'low',
  },
];

function detectFallacies(message, speaker) {
  const detected = [];

  for (const fallacy of FALLACY_PATTERNS) {
    for (const pattern of fallacy.patterns) {
      if (pattern.test(message)) {
        detected.push({
          type: fallacy.type,
          name: fallacy.name,
          severity: fallacy.severity,
          speaker,
          snippet: extractSnippet(message, pattern),
          confidence: 0.6 + Math.random() * 0.35,
          timestamp: new Date().toISOString(),
        });
        break;
      }
    }
  }

  if (detected.length === 0 && Math.random() < 0.15) {
    const randomFallacy = FALLACY_PATTERNS[Math.floor(Math.random() * FALLACY_PATTERNS.length)];
    detected.push({
      type: randomFallacy.type,
      name: randomFallacy.name,
      severity: 'low',
      speaker,
      snippet: message.substring(0, 50) + '...',
      confidence: 0.3 + Math.random() * 0.2,
      timestamp: new Date().toISOString(),
    });
  }

  return detected;
}

function extractSnippet(message, pattern) {
  const match = message.match(pattern);
  if (!match) return message.substring(0, 60) + '...';
  const start = Math.max(0, match.index - 15);
  const end = Math.min(message.length, match.index + match[0].length + 15);
  return (start > 0 ? '...' : '') + message.substring(start, end) + (end < message.length ? '...' : '');
}

module.exports = { detectFallacies };
