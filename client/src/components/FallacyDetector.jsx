import { motion, AnimatePresence } from 'framer-motion';
import { FALLACY_TYPES } from '../utils/constants';

export default function FallacyDetector({ fallacies, latestFallacies }) {
  const recentFallacies = fallacies.slice(-8).reverse();

  return (
    <div className="p-4 border-t border-gray-800/50">
      <h3 className="text-xs font-orbitron font-bold text-arena-fire tracking-wider mb-3 flex items-center gap-2">
        <span>🎯</span> FALLACY DETECTION
        {fallacies.length > 0 && (
          <span className="bg-arena-fire/20 text-arena-fire px-2 py-0.5 rounded-full text-xs">
            {fallacies.length}
          </span>
        )}
      </h3>

      <div className="space-y-2">
        <AnimatePresence>
          {recentFallacies.map((fallacy, i) => {
            const info = FALLACY_TYPES[fallacy.type] || {};
            const isNew = latestFallacies.some(
              (f) => f.type === fallacy.type && f.timestamp === fallacy.timestamp
            );

            return (
              <motion.div
                key={`${fallacy.type}-${fallacy.timestamp}`}
                initial={isNew ? { opacity: 0, x: -20, scale: 0.9 } : { opacity: 1 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                className={`p-2 rounded-lg border text-xs ${
                  isNew ? 'bg-red-500/10 border-red-500/30' : 'bg-gray-800/30 border-gray-800'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1">
                    <span>{info.icon || '⚠️'}</span>
                    <span className="font-rajdhani font-bold" style={{ color: info.color }}>
                      {fallacy.name}
                    </span>
                  </div>
                  <span className={`px-1.5 py-0.5 rounded text-xs font-rajdhani
                    ${fallacy.speaker === 'user'
                      ? 'bg-arena-accent/10 text-arena-accent'
                      : 'bg-orange-500/10 text-orange-400'
                    }`}
                  >
                    {fallacy.speaker === 'user' ? 'YOU' : 'OPP'}
                  </span>
                </div>
                <p className="text-gray-500 font-inter text-xs truncate">{fallacy.snippet}</p>
                <div className="mt-1 flex items-center gap-2">
                  <div className="flex-1 h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(fallacy.confidence || 0.5) * 100}%`,
                        backgroundColor: info.color || '#ef4444',
                      }}
                    />
                  </div>
                  <span className="text-gray-600 text-xs font-rajdhani">
                    {Math.round((fallacy.confidence || 0.5) * 100)}%
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {fallacies.length === 0 && (
          <div className="text-center py-4 text-gray-600 text-xs font-inter">
            No fallacies detected yet...
          </div>
        )}
      </div>
    </div>
  );
}
