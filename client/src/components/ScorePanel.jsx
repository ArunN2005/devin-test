import { motion } from 'framer-motion';

const SCORE_CATEGORIES = [
  { key: 'logic', label: 'LOGIC', color: '#00f0ff', icon: '🧠' },
  { key: 'evidence', label: 'EVIDENCE', color: '#22c55e', icon: '📊' },
  { key: 'persuasion', label: 'PERSUASION', color: '#8b5cf6', icon: '🎯' },
  { key: 'consistency', label: 'CONSISTENCY', color: '#f97316', icon: '🔗' },
  { key: 'emotionalAppeal', label: 'EMOTION', color: '#ec4899', icon: '💔' },
];

export default function ScorePanel({ userScores, opponentScores, opponent, latestScores }) {
  return (
    <div className="p-4 space-y-6">
      <div className="text-center">
        <h3 className="text-xs font-orbitron font-bold text-gray-500 tracking-wider mb-1">LIVE SCORING</h3>
        <div className="flex items-center justify-center gap-4">
          <div>
            <div className="text-3xl font-orbitron font-black text-arena-accent">
              {userScores.total}
            </div>
            <div className="text-xs text-gray-500 font-rajdhani">YOU</div>
          </div>
          <div className="text-gray-700 font-orbitron text-sm">VS</div>
          <div>
            <div className="text-3xl font-orbitron font-black" style={{ color: opponent?.color }}>
              {opponentScores.total}
            </div>
            <div className="text-xs text-gray-500 font-rajdhani">OPP</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {SCORE_CATEGORIES.map(({ key, label, color, icon }) => (
          <div key={key}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1">
                <span className="text-xs">{icon}</span>
                <span className="text-xs font-rajdhani font-bold text-gray-400">{label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-orbitron text-arena-accent">{userScores[key]}</span>
                <span className="text-xs text-gray-700">|</span>
                <span className="text-xs font-orbitron" style={{ color: opponent?.color }}>
                  {opponentScores[key]}
                </span>
              </div>
            </div>
            <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="absolute left-0 top-0 h-full rounded-full"
                style={{ backgroundColor: '#00f0ff' }}
                initial={{ width: 0 }}
                animate={{ width: `${userScores[key] / 2}%` }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
              <motion.div
                className="absolute right-0 top-0 h-full rounded-full"
                style={{ backgroundColor: opponent?.color || '#666' }}
                initial={{ width: 0 }}
                animate={{ width: `${opponentScores[key] / 2}%` }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Latest Round Scores */}
      {latestScores && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="arena-card p-3"
        >
          <h4 className="text-xs font-orbitron font-bold text-arena-accent mb-2">LAST ROUND</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-gray-500 font-rajdhani">Your Score</span>
              <div className="text-lg font-orbitron font-bold text-arena-accent">
                {latestScores.user.total}
              </div>
            </div>
            <div>
              <span className="text-gray-500 font-rajdhani">Opp Score</span>
              <div className="text-lg font-orbitron font-bold" style={{ color: opponent?.color }}>
                {latestScores.opponent.total}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
