import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ELO_RANKS } from '../utils/constants';

const MOCK_LEADERBOARD = [
  { position: 1, username: 'PhiloKing', elo: 2150, rank: { name: 'Titan', icon: '👑', color: '#ffd700' }, wins: 142, losses: 23, draws: 8, faction: 'Philosophers' },
  { position: 2, username: 'LogicLord', elo: 2050, rank: { name: 'Titan', icon: '👑', color: '#ffd700' }, wins: 128, losses: 31, draws: 5, faction: 'Engineers' },
  { position: 3, username: 'DebateQueen', elo: 1980, rank: { name: 'Demagogue', icon: '🔥', color: '#ef4444' }, wins: 115, losses: 28, draws: 12, faction: 'Progressives' },
  { position: 4, username: 'RhetoricalNinja', elo: 1890, rank: { name: 'Demagogue', icon: '🔥', color: '#ef4444' }, wins: 98, losses: 35, draws: 7, faction: 'Strategists' },
  { position: 5, username: 'SocratesStudent', elo: 1820, rank: { name: 'Demagogue', icon: '🔥', color: '#ef4444' }, wins: 87, losses: 32, draws: 11, faction: 'Philosophers' },
  { position: 6, username: 'ArgumentMaster', elo: 1750, rank: { name: 'Philosopher', icon: '🏛️', color: '#f97316' }, wins: 76, losses: 38, draws: 6, faction: 'Academics' },
  { position: 7, username: 'CriticalThinker', elo: 1680, rank: { name: 'Philosopher', icon: '🏛️', color: '#f97316' }, wins: 65, losses: 41, draws: 9, faction: 'Scientists' },
  { position: 8, username: 'EvidenceHunter', elo: 1620, rank: { name: 'Philosopher', icon: '🏛️', color: '#f97316' }, wins: 58, losses: 43, draws: 4, faction: 'Academics' },
  { position: 9, username: 'PersuasionPro', elo: 1540, rank: { name: 'Tactician', icon: '🎯', color: '#8b5cf6' }, wins: 52, losses: 45, draws: 8, faction: 'Investors' },
  { position: 10, username: 'FallacyFinder', elo: 1480, rank: { name: 'Tactician', icon: '🎯', color: '#8b5cf6' }, wins: 45, losses: 42, draws: 13, faction: 'Engineers' },
];

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState(MOCK_LEADERBOARD);
  const [selectedRank, setSelectedRank] = useState(null);

  useEffect(() => {
    fetch('/api/leaderboard')
      .then((res) => res.json())
      .then((data) => {
        if (data.length > 0) setLeaderboard(data);
      })
      .catch(() => {});
  }, []);

  const filtered = selectedRank
    ? leaderboard.filter((u) => u.rank.name === selectedRank)
    : leaderboard;

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl font-orbitron font-black mb-2">
            <span className="text-arena-gold gold-text">RANKINGS</span>
          </h1>
          <p className="text-gray-500 font-inter">The greatest debaters in the arena</p>
        </motion.div>

        {/* Rank Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <button
            onClick={() => setSelectedRank(null)}
            className={`px-3 py-1.5 rounded-full text-xs font-rajdhani font-bold transition-all
              ${!selectedRank ? 'bg-arena-accent/20 text-arena-accent border border-arena-accent/30' : 'bg-gray-800 text-gray-500 hover:text-white'}`}
          >
            ALL
          </button>
          {ELO_RANKS.map((rank) => (
            <button
              key={rank.name}
              onClick={() => setSelectedRank(selectedRank === rank.name ? null : rank.name)}
              className={`px-3 py-1.5 rounded-full text-xs font-rajdhani font-bold transition-all flex items-center gap-1
                ${selectedRank === rank.name
                  ? 'border'
                  : 'bg-gray-800 text-gray-500 hover:text-white'
                }`}
              style={selectedRank === rank.name ? { backgroundColor: rank.color + '15', color: rank.color, borderColor: rank.color + '40' } : {}}
            >
              <span>{rank.icon}</span>
              <span>{rank.name}</span>
            </button>
          ))}
        </div>

        {/* Top 3 Podium */}
        {!selectedRank && (
          <div className="flex items-end justify-center gap-4 mb-10">
            {[1, 0, 2].map((idx) => {
              const player = leaderboard[idx];
              if (!player) return null;
              const heights = ['h-32', 'h-24', 'h-20'];
              const sizes = ['text-5xl', 'text-4xl', 'text-3xl'];
              const medals = ['🥇', '🥈', '🥉'];

              return (
                <motion.div
                  key={player.position}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  className="text-center"
                >
                  <div className={sizes[player.position - 1] + ' mb-2'}>{medals[player.position - 1]}</div>
                  <div className="arena-card p-4 min-w-[120px]">
                    <div className="text-sm font-orbitron font-bold text-white mb-1">{player.username}</div>
                    <div className="text-lg font-orbitron font-black" style={{ color: player.rank.color }}>
                      {player.elo}
                    </div>
                    <div className="text-xs text-gray-500 font-rajdhani">{player.rank.name}</div>
                  </div>
                  <div className={`w-full ${heights[player.position - 1]} bg-gradient-to-t from-gray-800 to-gray-900 rounded-t-lg mt-2`}
                    style={{ borderTop: `2px solid ${player.rank.color}` }} />
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Leaderboard Table */}
        <div className="arena-card overflow-hidden">
          <div className="grid grid-cols-12 gap-2 px-4 py-3 bg-gray-800/30 text-xs font-rajdhani font-bold text-gray-500">
            <div className="col-span-1">#</div>
            <div className="col-span-3">WARRIOR</div>
            <div className="col-span-2">RANK</div>
            <div className="col-span-2 text-center">ELO</div>
            <div className="col-span-2 text-center">W/L/D</div>
            <div className="col-span-2 text-center">WIN %</div>
          </div>

          {filtered.map((player, i) => {
            const totalGames = player.wins + player.losses + player.draws;
            const winRate = totalGames > 0 ? Math.round((player.wins / totalGames) * 100) : 0;

            return (
              <motion.div
                key={player.position}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="grid grid-cols-12 gap-2 px-4 py-3 border-t border-gray-800/30 hover:bg-gray-800/20 transition-colors items-center"
              >
                <div className="col-span-1 text-sm font-orbitron font-bold text-gray-600">
                  {player.position}
                </div>
                <div className="col-span-3">
                  <div className="text-sm font-rajdhani font-bold text-white">{player.username}</div>
                  {player.faction && (
                    <div className="text-xs text-gray-600 font-inter">{player.faction}</div>
                  )}
                </div>
                <div className="col-span-2 flex items-center gap-1">
                  <span>{player.rank.icon}</span>
                  <span className="text-xs font-rajdhani font-bold" style={{ color: player.rank.color }}>
                    {player.rank.name}
                  </span>
                </div>
                <div className="col-span-2 text-center">
                  <span className="text-sm font-orbitron font-bold" style={{ color: player.rank.color }}>
                    {player.elo}
                  </span>
                </div>
                <div className="col-span-2 text-center text-xs font-rajdhani text-gray-400">
                  <span className="text-green-400">{player.wins}</span>/
                  <span className="text-red-400">{player.losses}</span>/
                  <span className="text-gray-500">{player.draws}</span>
                </div>
                <div className="col-span-2 text-center">
                  <div className="inline-flex items-center gap-2">
                    <div className="w-12 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-green-500"
                        style={{ width: `${winRate}%` }}
                      />
                    </div>
                    <span className="text-xs font-rajdhani text-gray-400">{winRate}%</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
