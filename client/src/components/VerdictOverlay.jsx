import { motion } from 'framer-motion';

export default function VerdictOverlay({ verdict, opponent, user, onClose, onRematch }) {
  const isWin = verdict.winner === 'user';
  const isDraw = verdict.winner === 'draw';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 30 }}
        transition={{ type: 'spring', bounce: 0.3 }}
        className="arena-card p-8 max-w-lg w-full mx-4 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Result Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', bounce: 0.5 }}
          className="text-6xl mb-4"
        >
          {isWin ? '🏆' : isDraw ? '🤝' : '💀'}
        </motion.div>

        {/* Result Text */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`text-3xl font-orbitron font-black mb-2 ${
            isWin ? 'text-arena-gold gold-text' : isDraw ? 'text-arena-accent' : 'text-arena-fire'
          }`}
        >
          {isWin ? 'VICTORY' : isDraw ? 'DRAW' : 'DEFEATED'}
        </motion.h2>

        <p className="text-sm text-gray-500 font-rajdhani mb-6">
          {verdict.margin === 'dominant' ? 'Absolute domination!' :
           verdict.margin === 'clear' ? 'A clear outcome.' :
           verdict.margin === 'narrow' ? 'That was incredibly close!' :
           'Neither side could claim victory.'}
        </p>

        {/* Scores */}
        <div className="flex items-center justify-center gap-8 mb-6">
          <div>
            <div className="text-4xl font-orbitron font-black text-arena-accent">{verdict.userTotal}</div>
            <div className="text-xs text-gray-500 font-rajdhani">{user.username}</div>
          </div>
          <div className="text-gray-700 font-orbitron text-lg">VS</div>
          <div>
            <div className="text-4xl font-orbitron font-black" style={{ color: opponent?.color }}>
              {verdict.opponentTotal}
            </div>
            <div className="text-xs text-gray-500 font-rajdhani">{opponent?.name}</div>
          </div>
        </div>

        {/* ELO Change */}
        <div className="mb-6">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-orbitron font-bold
            ${verdict.eloChange > 0
              ? 'bg-green-500/10 text-green-400 border border-green-500/20'
              : verdict.eloChange < 0
                ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                : 'bg-gray-800 text-gray-400 border border-gray-700'
            }`}
          >
            <span>ELO</span>
            <span>{verdict.eloChange > 0 ? '+' : ''}{verdict.eloChange}</span>
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        {(verdict.strengths.length > 0 || verdict.weaknesses.length > 0) && (
          <div className="text-left mb-6 space-y-3">
            {verdict.strengths.length > 0 && (
              <div>
                <h4 className="text-xs font-orbitron text-green-400 mb-1">STRENGTHS</h4>
                {verdict.strengths.map((s, i) => (
                  <p key={i} className="text-xs text-gray-400 font-inter">+ {s}</p>
                ))}
              </div>
            )}
            {verdict.weaknesses.length > 0 && (
              <div>
                <h4 className="text-xs font-orbitron text-red-400 mb-1">AREAS TO IMPROVE</h4>
                {verdict.weaknesses.map((w, i) => (
                  <p key={i} className="text-xs text-gray-400 font-inter">- {w}</p>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 justify-center">
          <button onClick={onRematch} className="arena-button-fire px-6 py-2 text-sm">
            REMATCH
          </button>
          <button onClick={onClose} className="arena-button-ghost px-6 py-2 text-sm">
            REVIEW
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
