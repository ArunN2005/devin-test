import { motion } from 'framer-motion';
import { AUDIENCE_SEGMENTS } from '../utils/constants';

export default function PersuasionMap({ persuasionMap, history }) {
  if (!persuasionMap) {
    return (
      <div className="p-4">
        <h3 className="text-xs font-orbitron font-bold text-arena-purple tracking-wider mb-3 flex items-center gap-2">
          <span>📊</span> PERSUASION MAP
        </h3>
        <div className="text-center py-8 text-gray-600 text-xs font-inter">
          Make your first argument to see the persuasion map...
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h3 className="text-xs font-orbitron font-bold text-arena-purple tracking-wider mb-3 flex items-center gap-2">
        <span>📊</span> PERSUASION MAP
      </h3>

      {/* Overall */}
      <div className="arena-card p-3 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-rajdhani text-arena-accent">YOU</span>
          <span className="text-xs font-rajdhani text-gray-500">
            {persuasionMap.momentum === 'user' ? '🔥 MOMENTUM' :
             persuasionMap.momentum === 'opponent' ? '⚡ DEFENDING' : '⚖️ EVEN'}
          </span>
          <span className="text-xs font-rajdhani text-arena-fire">OPP</span>
        </div>
        <div className="relative h-4 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-arena-accent to-cyan-400 rounded-full"
            animate={{ width: `${persuasionMap.overall.userPercent}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs font-orbitron text-arena-accent font-bold">
            {persuasionMap.overall.userPercent}%
          </span>
          <span className="text-xs font-orbitron text-arena-fire font-bold">
            {persuasionMap.overall.opponentPercent}%
          </span>
        </div>
      </div>

      {/* Segments */}
      <div className="space-y-3">
        {AUDIENCE_SEGMENTS.map((seg) => {
          const data = persuasionMap.segments[seg.id];
          if (!data) return null;

          return (
            <div key={seg.id}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1">
                  <span className="text-xs">{seg.icon}</span>
                  <span className="text-xs font-rajdhani font-bold" style={{ color: seg.color }}>
                    {seg.name}
                  </span>
                </div>
                <span className="text-xs font-rajdhani text-gray-500">
                  {data.enthusiasm}% engaged
                </span>
              </div>
              <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="absolute left-0 top-0 h-full rounded-full"
                  style={{ backgroundColor: '#00f0ff' }}
                  animate={{ width: `${data.userPercent}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              </div>
              <div className="flex justify-between mt-0.5">
                <span className="text-xs text-arena-accent font-rajdhani">{data.userPercent}%</span>
                <span className="text-xs text-arena-fire font-rajdhani">{data.opponentPercent}%</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Insight */}
      {persuasionMap.segments && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 p-3 rounded-lg bg-arena-purple/5 border border-arena-purple/20"
        >
          <p className="text-xs font-inter text-gray-400">
            {generateInsight(persuasionMap)}
          </p>
        </motion.div>
      )}
    </div>
  );
}

function generateInsight(map) {
  const segments = Object.entries(map.segments);
  const best = segments.reduce((max, [id, data]) =>
    data.userPercent > (max[1]?.userPercent || 0) ? [id, data] : max, ['', null]);
  const worst = segments.reduce((min, [id, data]) =>
    data.userPercent < (min[1]?.userPercent || 100) ? [id, data] : min, ['', null]);

  const bestSeg = AUDIENCE_SEGMENTS.find(s => s.id === best[0]);
  const worstSeg = AUDIENCE_SEGMENTS.find(s => s.id === worst[0]);

  if (bestSeg && worstSeg && best[1] && worst[1]) {
    return `Your argument persuaded ${best[1].userPercent}% of ${bestSeg.name} but only ${worst[1].userPercent}% of ${worstSeg.name}.`;
  }
  return 'Build your arguments to shift audience opinion in your favor.';
}
