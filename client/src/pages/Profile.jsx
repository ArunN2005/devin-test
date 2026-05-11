import { motion } from 'framer-motion';
import { ELO_RANKS } from '../utils/constants';

export default function Profile({ user, setUser }) {
  const currentRank = ELO_RANKS.find((r) => user.elo >= r.min && user.elo <= r.max) || ELO_RANKS[0];
  const nextRank = ELO_RANKS[ELO_RANKS.indexOf(currentRank) + 1];
  const progress = nextRank
    ? Math.round(((user.elo - currentRank.min) / (nextRank.min - currentRank.min)) * 100)
    : 100;

  const totalGames = user.wins + user.losses + user.draws;
  const winRate = totalGames > 0 ? Math.round((user.wins / totalGames) * 100) : 0;

  const factions = [
    { name: 'Tech Optimists', icon: '🚀', color: '#00f0ff' },
    { name: 'Environmentalists', icon: '🌍', color: '#22c55e' },
    { name: 'Libertarians', icon: '🗽', color: '#ffd700' },
    { name: 'Scientists', icon: '🔬', color: '#3b82f6' },
    { name: 'Philosophers', icon: '🏛️', color: '#8b5cf6' },
    { name: 'Anime Fans', icon: '⚡', color: '#ec4899' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="arena-card p-8 text-center"
        >
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-arena-accent to-arena-purple flex items-center justify-center text-3xl font-bold mx-auto mb-4">
            {user.username[0]}
          </div>
          <h1 className="text-2xl font-orbitron font-black text-white mb-1">{user.username}</h1>
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-xl">{currentRank.icon}</span>
            <span className="text-lg font-rajdhani font-bold" style={{ color: currentRank.color }}>
              {currentRank.name}
            </span>
          </div>
          <div className="text-4xl font-orbitron font-black text-arena-accent glow-text mb-2">
            {user.elo}
          </div>
          <p className="text-xs text-gray-500 font-rajdhani">ELO RATING</p>

          {/* Progress to next rank */}
          {nextRank && (
            <div className="mt-6 max-w-xs mx-auto">
              <div className="flex justify-between mb-1">
                <span className="text-xs font-rajdhani" style={{ color: currentRank.color }}>
                  {currentRank.icon} {currentRank.name}
                </span>
                <span className="text-xs font-rajdhani" style={{ color: nextRank.color }}>
                  {nextRank.icon} {nextRank.name}
                </span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: currentRank.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
              <p className="text-xs text-gray-600 font-rajdhani mt-1">
                {nextRank.min - user.elo} ELO to {nextRank.name}
              </p>
            </div>
          )}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'TOTAL BATTLES', value: totalGames, color: 'text-white' },
            { label: 'VICTORIES', value: user.wins, color: 'text-green-400' },
            { label: 'DEFEATS', value: user.losses, color: 'text-red-400' },
            { label: 'WIN RATE', value: `${winRate}%`, color: 'text-arena-accent' },
          ].map((stat) => (
            <div key={stat.label} className="arena-card p-4 text-center">
              <div className={`text-2xl font-orbitron font-black ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-gray-500 font-rajdhani mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Faction Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="arena-card p-6"
        >
          <h2 className="text-lg font-orbitron font-bold text-white mb-4">
            JOIN A <span className="text-arena-purple">FACTION</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {factions.map((faction) => (
              <button
                key={faction.name}
                onClick={() => setUser((prev) => ({ ...prev, faction: faction.name }))}
                className={`p-3 rounded-lg border transition-all duration-200 text-left
                  ${user.faction === faction.name
                    ? 'border-opacity-50'
                    : 'border-gray-800 hover:border-gray-700 bg-gray-900/50'
                  }`}
                style={user.faction === faction.name ? {
                  backgroundColor: faction.color + '10',
                  borderColor: faction.color + '40',
                } : {}}
              >
                <span className="text-xl">{faction.icon}</span>
                <div className="text-sm font-rajdhani font-bold mt-1" style={{ color: user.faction === faction.name ? faction.color : '#9ca3af' }}>
                  {faction.name}
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* All Ranks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="arena-card p-6"
        >
          <h2 className="text-lg font-orbitron font-bold text-white mb-4">
            RANK <span className="text-arena-gold">PROGRESSION</span>
          </h2>
          <div className="space-y-3">
            {ELO_RANKS.map((rank) => {
              const isCurrentRank = rank.name === currentRank.name;
              const isAchieved = user.elo >= rank.min;

              return (
                <div
                  key={rank.name}
                  className={`flex items-center gap-4 p-3 rounded-lg transition-all
                    ${isCurrentRank ? 'bg-gray-800/50 border border-gray-700' : ''}
                    ${!isAchieved ? 'opacity-40' : ''}`}
                >
                  <span className="text-2xl">{rank.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-orbitron font-bold" style={{ color: rank.color }}>
                        {rank.name}
                      </span>
                      {isCurrentRank && (
                        <span className="text-xs bg-arena-accent/20 text-arena-accent px-2 py-0.5 rounded-full font-rajdhani">
                          CURRENT
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-600 font-rajdhani">
                      {rank.min} - {rank.max === Infinity ? '∞' : rank.max} ELO
                    </span>
                  </div>
                  {isAchieved && !isCurrentRank && (
                    <span className="text-green-500 text-xs font-rajdhani">ACHIEVED</span>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
