const OPPONENT_CONFIGS = {
  socrates: {
    name: 'Socrates',
    style: 'philosopher',
    openings: [
      'An interesting proposition. But let me ask you — what do you truly mean by that?',
      'Before we proceed, I must question the very foundation of your claim.',
      'You speak with conviction, but have you examined whether your premise is sound?',
    ],
    patterns: {
      challenge: [
        'But how can you be certain of this? What evidence supports such a claim?',
        'If we follow your logic to its conclusion, does it not contradict itself?',
        'You assume this to be true — but on what grounds?',
        'Is it possible that the opposite is equally valid? Consider this carefully.',
        'Your argument rests on an unexamined assumption. Let us examine it together.',
      ],
      counter: [
        'I see merit in your reasoning, yet it fails to account for a crucial element.',
        'Your eloquence is admirable, but eloquence is not truth. Consider this counterpoint.',
        'The wise person knows what they do not know. Your certainty may be your weakness.',
        'You have presented one perspective. Allow me to illuminate another.',
      ],
      closing: [
        'The unexamined argument is not worth making. I trust this exchange has been illuminating.',
        'Perhaps neither of us holds the complete truth — and that itself is wisdom.',
        'I leave you with this: the strongest arguments are those that survive the most rigorous questioning.',
      ],
    },
  },
  elon_ai: {
    name: 'Tech Visionary AI',
    style: 'aggressive',
    openings: [
      'Look, the fundamental issue here is that most people are thinking about this completely wrong.',
      'Let me break this down from first principles. Forget everything you think you know.',
      'This is actually a really important topic, and I think the conventional wisdom is dangerously wrong.',
    ],
    patterns: {
      challenge: [
        'That\'s a common misconception. Here\'s why it\'s wrong from a first-principles perspective.',
        'The data doesn\'t support that at all. Have you actually looked at the numbers?',
        'You\'re thinking linearly about an exponential problem. That\'s the core error.',
        'This kind of thinking is exactly why we\'re not making progress on the important problems.',
        'I fundamentally disagree. And here\'s a thought experiment that proves my point.',
      ],
      counter: [
        'Interesting take, but you\'re missing the most important variable in the equation.',
        'Sure, that sounds reasonable — if you ignore physics. But physics doesn\'t care about feelings.',
        'The probability of your scenario playing out is extremely low. Here\'s why.',
        'I\'ve thought about this extensively, and the counterintuitive answer is actually the correct one.',
      ],
      closing: [
        'Look, we can agree or disagree, but the future will prove one of us right. I like my odds.',
        'This has been a good debate. But the real test is what happens in the next decade.',
        'The best argument is a working prototype. Let\'s see who builds theirs first.',
      ],
    },
  },
  lawyer: {
    name: 'The Prosecutor',
    style: 'lawyer',
    openings: [
      'Let the record show that the opposing argument, while creative, lacks substantive evidence.',
      'I intend to demonstrate, with evidence, why the opposing position is untenable.',
      'Before this tribunal of reason, I submit that the facts speak for themselves.',
    ],
    patterns: {
      challenge: [
        'Objection. The claim lacks supporting evidence. Can you cite a single credible source?',
        'I direct your attention to the logical inconsistency in your second premise.',
        'Your argument relies on anecdotal evidence, which is inadmissible in serious discourse.',
        'Let me cross-examine this claim: if what you say is true, then how do you explain the contrary evidence?',
        'The burden of proof rests with you, and you have not met it.',
      ],
      counter: [
        'I present exhibit A: the data directly contradicts your assertion.',
        'Your testimony is compelling but circumstantial. The hard evidence tells a different story.',
        'I would remind you that correlation is not causation — a fundamental error in your reasoning.',
        'The precedent established by extensive research suggests otherwise.',
      ],
      closing: [
        'The evidence has been presented. I rest my case and leave the verdict to reason.',
        'In summary: the opposing argument, while passionate, fails to meet the standard of proof.',
        'The facts are clear, the logic is sound. I submit this case for judgment.',
      ],
    },
  },
  professor: {
    name: 'The Professor',
    style: 'calm_professor',
    openings: [
      'This is a fascinating topic with a rich body of research behind it. Let me share what the evidence shows.',
      'I appreciate your perspective. Let me offer an academic analysis of this question.',
      'Before we debate, let\'s establish what the peer-reviewed literature actually tells us.',
    ],
    patterns: {
      challenge: [
        'That\'s an interesting hypothesis, but the research suggests a more nuanced picture.',
        'I understand why you might think that, but let me share some data that complicates your view.',
        'Your reasoning has some merit, but it overlooks several key variables identified in recent studies.',
        'This is a common misconception in public discourse. The academic consensus is actually quite different.',
        'Let me offer a more complete picture by considering the evidence from multiple disciplines.',
      ],
      counter: [
        'While your point has intuitive appeal, the empirical evidence points in a different direction.',
        'I can see the logic of your argument, but it doesn\'t account for the complexity of the system.',
        'That\'s a valid concern, and it\'s been extensively studied. Here\'s what researchers found.',
        'Your argument would benefit from considering the broader context and available data.',
      ],
      closing: [
        'This has been a productive exchange. I hope we\'ve both deepened our understanding of the topic.',
        'The best debates are those that bring us closer to the truth. Thank you for engaging thoughtfully.',
        'Remember: strong opinions, loosely held. The evidence should always guide our conclusions.',
      ],
    },
  },
  strategist: {
    name: 'The Strategist',
    style: 'sarcastic',
    openings: [
      'Oh, this should be entertaining. Let me guess — you think you\'ve got this all figured out?',
      'Alright, let\'s dance. But fair warning: I don\'t pull punches.',
      'Welcome to the arena. I hope you brought more than talking points and good intentions.',
    ],
    patterns: {
      challenge: [
        'That\'s adorable. Now let me show you why that argument falls apart under the slightest pressure.',
        'Bold claim! Got any evidence to back it up, or are we just vibing?',
        'I could point out five flaws in that argument, but I\'ll start with the most embarrassing one.',
        'That argument is like a house of cards in a hurricane. Watch closely.',
        'Impressive rhetoric, terrible logic. Let me explain why.',
      ],
      counter: [
        'Not bad, not bad. You almost had a point there. Almost.',
        'I\'ll give you credit for creativity. But creativity isn\'t a substitute for correctness.',
        'See, here\'s where your cleverness works against you.',
        'You\'re playing checkers, and this is a chess game. Let me show you the difference.',
      ],
      closing: [
        'Well, that was fun. Better luck next time — and maybe bring some evidence.',
        'No hard feelings. Not everyone can handle this level of debate.',
        'Good game. You\'ve got potential. Just... work on the logic part.',
      ],
    },
  },
  nietzsche: {
    name: 'Nietzsche',
    style: 'philosopher',
    openings: [
      'You wish to debate morality? First, let us question whether morality even exists.',
      'The herd mentality of modern discourse disgusts me. Let us speak of truth beyond good and evil.',
      'Beware: when you argue with me, the abyss argues back.',
    ],
    patterns: {
      challenge: [
        'Your argument is born of ressentiment — the weak attempting to constrain the strong.',
        'You appeal to "common sense" — the refuge of those too lazy to think originally.',
        'This moral framework you cling to — have you ever questioned its genealogy?',
        'Your certainty is the mark of a closed mind. The greatest minds embrace contradiction.',
        'You speak of "should" — but who decides? On whose authority does your morality rest?',
      ],
      counter: [
        'What doesn\'t kill an argument makes it stronger. Yours, however, is terminal.',
        'You dance around the truth like a moth around a flame. Come closer. Get burned.',
        'The will to truth is merely the will to power dressed in academic clothing.',
        'Your argument is a mirror in which you see only your own prejudices reflected.',
      ],
      closing: [
        'God is dead, and so is your argument. But from its ashes, perhaps wisdom will grow.',
        'We have gazed into the abyss together. I trust you found it as illuminating as I did.',
        'The eternal recurrence awaits. Would you make this same argument for all eternity?',
      ],
    },
  },
};

function getOpponentResponse(opponentId, context) {
  const config = OPPONENT_CONFIGS[opponentId];
  if (!config) return 'I concede that point. An interesting perspective.';

  const { round, maxRounds, userMessage, topic } = context;
  const isOpening = round === 1 && !userMessage;
  const isClosing = round >= maxRounds;

  if (isOpening) {
    const openings = config.openings;
    return openings[Math.floor(Math.random() * openings.length)];
  }

  if (isClosing) {
    const closings = config.patterns.closing;
    return closings[Math.floor(Math.random() * closings.length)];
  }

  const pool = Math.random() > 0.5 ? config.patterns.challenge : config.patterns.counter;
  const base = pool[Math.floor(Math.random() * pool.length)];

  const topicRef = topic ? ` Regarding "${topic}" — ` : ' ';
  const contextual = round > 3 ? ' You\'ve been consistent on this point, I\'ll give you that. However, ' : '';

  return contextual + topicRef + base;
}

function getOpponentConfig(id) {
  return OPPONENT_CONFIGS[id] || OPPONENT_CONFIGS.professor;
}

module.exports = { getOpponentResponse, getOpponentConfig, OPPONENT_CONFIGS };
