import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { DEBATE_MODES, AI_OPPONENTS, CASUAL_TOPICS, SERIOUS_TOPICS } from '../utils/constants';

export default function ArenaSelect() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedMode, setSelectedMode] = useState(null);
  const [selectedOpponent, setSelectedOpponent] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [customTopic, setCustomTopic] = useState('');
  const [loading, setLoading] = useState(false);

  const topics = selectedMode?.id === 'serious' || selectedMode?.id === 'courtroom'
    ? SERIOUS_TOPICS
    : CASUAL_TOPICS;

  const handleStartDebate = async () => {
    const topic = customTopic || selectedTopic;
    if (!topic || !selectedOpponent) return;

    setLoading(true);
    try {
      const res = await fetch('/api/debates/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          mode: selectedMode?.id || 'casual',
          opponentId: selectedOpponent.id,
          maxRounds: selectedMode?.rounds || 6,
        }),
      });
      const debate = await res.json();
      navigate(`/debate/${debate.id}`);
    } catch (error) {
      console.error('Failed to start debate:', error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-orbitron font-bold text-sm
                ${step >= s ? 'bg-arena-accent text-gray-950' : 'bg-gray-800 text-gray-500'}`}>
                {s}
              </div>
              {s < 3 && (
                <div className={`w-16 h-0.5 ${step > s ? 'bg-arena-accent' : 'bg-gray-800'}`} />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Choose Mode */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h2 className="text-3xl font-orbitron font-bold mb-2">
                  SELECT <span className="text-arena-accent">BATTLE MODE</span>
                </h2>
                <p className="text-gray-500 font-inter">Choose how you want to fight</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.values(DEBATE_MODES).map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => { setSelectedMode(mode); setStep(2); }}
                    className={`arena-card p-6 text-left hover:border-arena-accent/30 transition-all duration-300 group
                      ${selectedMode?.id === mode.id ? 'border-arena-accent' : ''}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{mode.icon}</div>
                      <div>
                        <h3 className="text-xl font-orbitron font-bold group-hover:text-arena-accent transition-colors">
                          {mode.name}
                        </h3>
                        <p className="text-sm text-gray-500 font-inter">{mode.description}</p>
                        <div className="flex gap-4 mt-2 text-xs font-rajdhani text-gray-600">
                          <span>{mode.rounds} Rounds</span>
                          <span>{mode.timePerTurn}s per turn</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Choose Opponent */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h2 className="text-3xl font-orbitron font-bold mb-2">
                  CHOOSE YOUR <span className="text-arena-fire">OPPONENT</span>
                </h2>
                <p className="text-gray-500 font-inter">Who dares to face you?</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {AI_OPPONENTS.map((opponent) => (
                  <button
                    key={opponent.id}
                    onClick={() => { setSelectedOpponent(opponent); setStep(3); }}
                    className={`arena-card p-5 text-left hover:border-gray-600 transition-all duration-300 group
                      ${selectedOpponent?.id === opponent.id ? 'border-arena-accent' : ''}`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-12 h-12 rounded-lg flex items-center justify-center text-xl"
                        style={{ backgroundColor: opponent.color + '20', border: `1px solid ${opponent.color}40` }}
                      >
                        {opponent.avatar}
                      </div>
                      <div>
                        <h3 className="font-orbitron font-bold" style={{ color: opponent.color }}>
                          {opponent.name}
                        </h3>
                        <p className="text-xs text-gray-500 font-rajdhani">{opponent.title}</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 font-inter mb-3">{opponent.personality}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-orbitron" style={{ color: opponent.color }}>
                        ELO {opponent.elo}
                      </span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, j) => (
                          <div
                            key={j}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{
                              backgroundColor: j < opponent.difficulty ? opponent.color : '#1f2937',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="text-center">
                <button
                  onClick={() => setStep(1)}
                  className="text-sm text-gray-500 hover:text-arena-accent transition-colors font-rajdhani"
                >
                  ← BACK TO MODE SELECTION
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Choose Topic */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h2 className="text-3xl font-orbitron font-bold mb-2">
                  PICK YOUR <span className="text-arena-purple">BATTLEFIELD</span>
                </h2>
                <p className="text-gray-500 font-inter">
                  Debating <span className="text-arena-accent">{selectedOpponent?.name}</span> in{' '}
                  <span className="text-arena-accent">{selectedMode?.name}</span>
                </p>
              </div>

              {/* Custom Topic */}
              <div className="arena-card p-6">
                <h3 className="text-sm font-orbitron font-bold text-arena-accent mb-3">CUSTOM TOPIC</h3>
                <input
                  type="text"
                  value={customTopic}
                  onChange={(e) => { setCustomTopic(e.target.value); setSelectedTopic(''); }}
                  placeholder="Enter your own debate topic..."
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600
                    focus:border-arena-accent focus:outline-none font-inter text-sm"
                />
              </div>

              {/* Suggested Topics */}
              <div>
                <h3 className="text-sm font-orbitron font-bold text-gray-500 mb-3">OR CHOOSE A TOPIC</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {topics.map((topic) => (
                    <button
                      key={topic}
                      onClick={() => { setSelectedTopic(topic); setCustomTopic(''); }}
                      className={`text-left p-4 rounded-lg border transition-all duration-200 font-inter text-sm
                        ${selectedTopic === topic
                          ? 'bg-arena-accent/10 border-arena-accent text-arena-accent'
                          : 'bg-gray-900/50 border-gray-800 text-gray-400 hover:border-gray-600 hover:text-white'
                        }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="text-sm text-gray-500 hover:text-arena-accent transition-colors font-rajdhani"
                >
                  ← BACK TO OPPONENTS
                </button>
                <button
                  onClick={handleStartDebate}
                  disabled={(!selectedTopic && !customTopic) || loading}
                  className={`arena-button-fire text-lg px-8 py-3
                    ${(!selectedTopic && !customTopic) || loading ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  {loading ? 'PREPARING ARENA...' : '⚔️ START BATTLE'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
