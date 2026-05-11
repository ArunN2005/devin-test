import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import ArenaSelect from './pages/ArenaSelect';
import DebateArena from './pages/DebateArena';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';

export default function App() {
  const [user, setUser] = useState({
    id: 'user-default',
    username: 'Challenger',
    elo: 1200,
    rank: 'Rhetorician',
    wins: 0,
    losses: 0,
    draws: 0,
    totalDebates: 0,
  });

  return (
    <div className="min-h-screen bg-arena-darker">
      <Navbar user={user} />
      <Routes>
        <Route path="/" element={<Landing user={user} />} />
        <Route path="/arena" element={<ArenaSelect />} />
        <Route path="/debate/:debateId" element={<DebateArena user={user} setUser={setUser} />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
      </Routes>
    </div>
  );
}
