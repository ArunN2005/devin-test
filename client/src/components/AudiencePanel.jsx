import { motion, AnimatePresence } from 'framer-motion';

export default function AudiencePanel({ reactions }) {
  return (
    <div className="p-4 border-t border-gray-800/50">
      <h3 className="text-xs font-orbitron font-bold text-arena-gold tracking-wider mb-3 flex items-center gap-2">
        <span>👥</span> AUDIENCE REACTIONS
      </h3>

      <div className="space-y-2">
        <AnimatePresence>
          {reactions.slice(-8).reverse().map((reaction, i) => (
            <motion.div
              key={`${reaction.timestamp}-${i}`}
              initial={{ opacity: 0, x: 20, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 p-2 rounded-lg bg-gray-800/30"
            >
              <span className="text-lg">{reaction.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-300 font-inter truncate">{reaction.text}</p>
                <p className="text-xs text-gray-600 font-rajdhani capitalize">{reaction.segment?.replace('_', ' ')}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {reactions.length === 0 && (
          <div className="text-center py-4 text-gray-600 text-xs font-inter">
            The audience is waiting...
          </div>
        )}
      </div>

      {/* Quick Reaction Bar */}
      <div className="mt-4 flex flex-wrap gap-1">
        {['🔥', '💀', '🧠', '👏', '💯', '🎯', '😂', '🤔'].map((emoji) => (
          <button
            key={emoji}
            className="w-8 h-8 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 flex items-center justify-center
              transition-all duration-200 hover:scale-110 text-sm"
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
