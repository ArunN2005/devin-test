import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AI_OPPONENTS, DEBATE_MODES } from '../utils/constants';

const stats = [
  { label: 'ACTIVE DEBATES', value: '12,847', icon: '⚔️' },
  { label: 'WARRIORS ONLINE', value: '3,291', icon: '🎮' },
  { label: 'FALLACIES DETECTED', value: '847K', icon: '🎯' },
  { label: 'ARGUMENTS SCORED', value: '2.1M', icon: '📊' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
};

export default function Landing() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-arena-accent/5 via-transparent to-arena-fire/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-arena-accent/5 rounded-full blur-[150px]" />
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-arena-purple/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1 className="text-6xl md:text-8xl font-orbitron font-black tracking-wider mb-2">
              <span className="text-arena-accent glow-text">ARGU</span>
              <span className="text-arena-fire fire-text">WAR</span>
            </h1>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-arena-accent via-arena-purple to-arena-fire rounded-full mb-8" />
          </motion.div>

          <motion.p
            className="text-xl md:text-3xl font-rajdhani font-light text-gray-300 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            WHERE ARGUMENTS BECOME SPORT
          </motion.p>

          <motion.p
            className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto mb-12 font-inter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Battle AI legends. Destroy fallacies. Climb the ranks.
            The platform where ideas compete — and only the strongest survive.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <Link to="/arena" className="arena-button-primary text-xl px-10 py-4">
              ENTER THE ARENA
            </Link>
            <Link to="/leaderboard" className="arena-button-ghost text-xl px-10 py-4">
              VIEW RANKINGS
            </Link>
          </motion.div>
        </div>

        {/* Animated particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-arena-accent/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
      </section>

      {/* Live Stats Bar */}
      <section className="border-y border-gray-800/50 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-orbitron font-bold text-white">{stat.value}</div>
                <div className="text-xs font-rajdhani text-gray-500 tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Debate Modes */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-2">
            CHOOSE YOUR <span className="text-arena-accent">BATTLEGROUND</span>
          </h2>
          <p className="text-gray-500 font-inter">Select your debate mode and prove your worth</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.values(DEBATE_MODES).map((mode, i) => (
            <motion.div
              key={mode.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Link to="/arena" className="block">
                <div className="arena-card p-6 hover:border-arena-accent/30 transition-all duration-300 group cursor-pointer h-full">
                  <div className="text-4xl mb-4">{mode.icon}</div>
                  <h3 className="text-xl font-orbitron font-bold mb-2 group-hover:text-arena-accent transition-colors">
                    {mode.name}
                  </h3>
                  <p className="text-sm text-gray-500 font-inter mb-4">{mode.description}</p>
                  <div className="flex items-center gap-4 text-xs font-rajdhani text-gray-600">
                    <span>{mode.rounds} Rounds</span>
                    <span>{mode.timePerTurn}s / Turn</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Opponents */}
      <section className="bg-gray-900/20 border-y border-gray-800/30 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-2">
              LEGENDARY <span className="text-arena-fire">OPPONENTS</span>
            </h2>
            <p className="text-gray-500 font-inter">Face the greatest minds. Can you handle the heat?</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AI_OPPONENTS.map((opponent, i) => (
              <motion.div
                key={opponent.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="arena-card p-6 hover:border-gray-700 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ backgroundColor: opponent.color + '20', border: `1px solid ${opponent.color}40` }}
                  >
                    {opponent.avatar}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-orbitron font-bold" style={{ color: opponent.color }}>
                      {opponent.name}
                    </h3>
                    <p className="text-xs font-rajdhani text-gray-500 mb-2">{opponent.title}</p>
                    <p className="text-sm text-gray-400 font-inter mb-3">{opponent.description}</p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-gray-600">ELO</span>
                        <span className="text-sm font-orbitron font-bold" style={{ color: opponent.color }}>
                          {opponent.elo}
                        </span>
                      </div>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, j) => (
                          <div
                            key={j}
                            className="w-2 h-2 rounded-full"
                            style={{
                              backgroundColor: j < opponent.difficulty ? opponent.color : '#1f2937',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-2">
            NOT JUST A CHATBOT. <span className="text-arena-purple">A WEAPON.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: '🎯', title: 'FALLACY DETECTION', desc: 'Real-time detection of ad hominem, strawman, false dilemma, and more. Displayed like esports stats.', color: 'arena-fire' },
            { icon: '📊', title: 'PERSUASION MAP', desc: 'Live graph showing who is winning emotionally, logically, and who is actually persuading neutrals.', color: 'arena-accent' },
            { icon: '👥', title: 'AUDIENCE SYSTEM', desc: 'AI simulates reactions from Gen Z, academics, engineers, investors. See who your argument resonates with.', color: 'arena-purple' },
            { icon: '🏆', title: 'ELO RANKINGS', desc: 'Competitive ranking system. Climb from Novice to Titan. Get addicted to improvement.', color: 'arena-gold' },
            { icon: '🧠', title: 'AI COACH', desc: 'Post-debate analysis: weak points, fallacies, stronger rebuttals. Learn rhetoric by fighting.', color: 'arena-green' },
            { icon: '🎬', title: 'VIRAL CLIPS', desc: 'Auto-generated highlights with cinematic captions. One click to TikTok, YouTube, Instagram.', color: 'arena-orange' },
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="arena-card p-6"
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className={`text-lg font-orbitron font-bold text-${feature.color} mb-2`}>{feature.title}</h3>
              <p className="text-sm text-gray-500 font-inter">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-arena-accent/10 via-arena-purple/10 to-arena-fire/10" />
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-orbitron font-black mb-6">
              READY TO <span className="text-arena-fire fire-text">FIGHT</span>?
            </h2>
            <p className="text-xl text-gray-400 font-rajdhani mb-8">
              The arena awaits. Your ideas will be tested.
            </p>
            <Link to="/arena" className="arena-button-fire text-xl px-12 py-5">
              ENTER THE ARENA NOW
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800/50 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-lg font-orbitron font-bold mb-2">
            <span className="text-arena-accent">ARGU</span>
            <span className="text-arena-fire">WAR</span>
          </div>
          <p className="text-xs text-gray-600 font-inter">Where Arguments Become Sport</p>
        </div>
      </footer>
    </div>
  );
}
