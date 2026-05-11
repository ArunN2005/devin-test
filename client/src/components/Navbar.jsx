import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navbar({ user }) {
  const location = useLocation();

  const links = [
    { to: '/', label: 'HOME' },
    { to: '/arena', label: 'ARENA' },
    { to: '/leaderboard', label: 'RANKINGS' },
    { to: '/profile', label: 'PROFILE' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-arena-darker/90 backdrop-blur-md border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-orbitron font-black tracking-wider">
              <span className="text-arena-accent glow-text">ARGU</span>
              <span className="text-arena-fire fire-text">WAR</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="relative px-4 py-2 font-rajdhani font-semibold text-sm tracking-wider"
              >
                <span className={location.pathname === link.to ? 'text-arena-accent' : 'text-gray-400 hover:text-white'}>
                  {link.label}
                </span>
                {location.pathname === link.to && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-arena-accent"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm font-rajdhani font-bold text-white">{user.username}</div>
              <div className="text-xs font-rajdhani text-arena-accent">ELO {user.elo}</div>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-arena-accent to-arena-purple flex items-center justify-center text-sm font-bold">
              {user.username[0]}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
