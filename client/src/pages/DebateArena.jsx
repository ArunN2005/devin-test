import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ScorePanel from '../components/ScorePanel';
import FallacyDetector from '../components/FallacyDetector';
import PersuasionMap from '../components/PersuasionMap';
import AudiencePanel from '../components/AudiencePanel';
import VerdictOverlay from '../components/VerdictOverlay';
import { AI_OPPONENTS } from '../utils/constants';

export default function DebateArena({ user, setUser }) {
  const { debateId } = useParams();
  const navigate = useNavigate();
  const [debate, setDebate] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [latestScores, setLatestScores] = useState(null);
  const [latestFallacies, setLatestFallacies] = useState([]);
  const [persuasionMap, setPersuasionMap] = useState(null);
  const [audienceReactions, setAudienceReactions] = useState([]);
  const [showVerdict, setShowVerdict] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const opponent = debate
    ? AI_OPPONENTS.find((o) => o.id === debate.opponentId) || AI_OPPONENTS[0]
    : null;

  useEffect(() => {
    fetchDebate();
  }, [debateId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [debate?.messages]);

  async function fetchDebate() {
    try {
      const res = await fetch(`/api/debates/${debateId}`);
      if (!res.ok) throw new Error('Debate not found');
      const data = await res.json();
      setDebate(data);
      if (data.status === 'completed' && data.verdict) {
        setShowVerdict(true);
      }
    } catch (error) {
      console.error('Failed to load debate:', error);
      navigate('/arena');
    } finally {
      setLoading(false);
    }
  }

  async function handleSend() {
    if (!message.trim() || sending || debate?.status !== 'active') return;

    setSending(true);
    try {
      const res = await fetch(`/api/debates/${debateId}/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message.trim() }),
      });
      const result = await res.json();

      setDebate(result.debate);
      setLatestScores({ user: result.userScores, opponent: result.oppScores });
      setLatestFallacies([...result.userFallacies, ...result.oppFallacies]);
      setPersuasionMap(result.persuasionMap);
      setAudienceReactions((prev) => [...prev, ...result.audienceReactions].slice(-10));
      setMessage('');

      if (result.debate.status === 'completed') {
        setUser((prev) => ({
          ...prev,
          elo: prev.elo + (result.debate.verdict?.eloChange || 0),
          totalDebates: prev.totalDebates + 1,
          wins: prev.wins + (result.debate.verdict?.winner === 'user' ? 1 : 0),
          losses: prev.losses + (result.debate.verdict?.winner === 'opponent' ? 1 : 0),
          draws: prev.draws + (result.debate.verdict?.winner === 'draw' ? 1 : 0),
        }));
        setTimeout(() => setShowVerdict(true), 1000);
      }

      inputRef.current?.focus();
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setSending(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 border-2 border-arena-accent border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-arena-accent font-orbitron text-sm">PREPARING ARENA...</p>
        </div>
      </div>
    );
  }

  if (!debate) return null;

  return (
    <div className="min-h-screen pt-16 flex flex-col">
      {/* Arena Header */}
      <div className="border-b border-gray-800/50 bg-gray-900/30 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/arena')}
              className="text-gray-500 hover:text-white text-sm font-rajdhani"
            >
              ← EXIT
            </button>
            <div className="h-4 w-px bg-gray-800" />
            <div>
              <h2 className="text-sm font-orbitron font-bold text-white">{debate.topic}</h2>
              <p className="text-xs text-gray-500 font-rajdhani">
                {debate.mode.toUpperCase()} MODE • ROUND {Math.min(debate.round, debate.maxRounds)}/{debate.maxRounds}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className={`px-3 py-1 rounded-full text-xs font-rajdhani font-bold
              ${debate.status === 'active'
                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                : 'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}
            >
              {debate.status === 'active' ? '🔴 LIVE' : 'COMPLETED'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Arena Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Scores & Stats */}
        <div className="hidden lg:block w-80 border-r border-gray-800/50 overflow-y-auto">
          <ScorePanel
            userScores={debate.scores.user}
            opponentScores={debate.scores.opponent}
            opponent={opponent}
            latestScores={latestScores}
          />
          <FallacyDetector
            fallacies={debate.fallacies}
            latestFallacies={latestFallacies}
          />
        </div>

        {/* Center - Debate Chat */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* VS Header */}
          <div className="px-4 py-4 border-b border-gray-800/30 bg-gray-900/20">
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-arena-accent to-cyan-400 flex items-center justify-center text-lg font-bold mx-auto mb-1">
                  {user.username[0]}
                </div>
                <div className="text-xs font-rajdhani font-bold text-white">{user.username}</div>
                <div className="text-xs font-rajdhani text-arena-accent">ELO {user.elo}</div>
              </div>
              <div className="text-2xl font-orbitron font-black text-gray-600">VS</div>
              <div className="text-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-lg mx-auto mb-1"
                  style={{ backgroundColor: opponent?.color + '30', border: `2px solid ${opponent?.color}` }}
                >
                  {opponent?.avatar}
                </div>
                <div className="text-xs font-rajdhani font-bold" style={{ color: opponent?.color }}>
                  {opponent?.name}
                </div>
                <div className="text-xs font-rajdhani text-gray-500">ELO {opponent?.elo}</div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            <AnimatePresence>
              {debate.messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.speaker === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[75%] ${msg.speaker === 'user' ? 'order-1' : ''}`}>
                    <div className={`debate-message ${
                      msg.speaker === 'user'
                        ? 'bg-arena-accent/10 border border-arena-accent/20 text-white'
                        : 'bg-gray-800/50 border border-gray-700/30 text-gray-200'
                    }`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-rajdhani font-bold"
                          style={{ color: msg.speaker === 'user' ? '#00f0ff' : opponent?.color }}>
                          {msg.speaker === 'user' ? user.username : opponent?.name}
                        </span>
                        <span className="text-xs text-gray-600 font-rajdhani">R{msg.round}</span>
                      </div>
                      <p className="text-sm font-inter leading-relaxed">{msg.text}</p>
                      {msg.scores && (
                        <div className="mt-3 flex flex-wrap gap-1">
                          {[
                            { key: 'logic', label: 'Logic', color: '#00f0ff' },
                            { key: 'evidence', label: 'Evidence', color: '#22c55e' },
                            { key: 'persuasion', label: 'Persuasion', color: '#8b5cf6' },
                          ].map(({ key, label, color }) => (
                            <span
                              key={key}
                              className="score-badge"
                              style={{ backgroundColor: color + '15', color, border: `1px solid ${color}30` }}
                            >
                              {label}: {msg.scores[key]}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-800/50 p-4 bg-gray-900/30">
            {debate.status === 'active' ? (
              <div className="flex gap-3 max-w-3xl mx-auto">
                <textarea
                  ref={inputRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Make your argument... (Enter to send)"
                  rows={2}
                  className="flex-1 bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white
                    placeholder-gray-600 focus:border-arena-accent focus:outline-none resize-none
                    font-inter text-sm"
                />
                <button
                  onClick={handleSend}
                  disabled={!message.trim() || sending}
                  className={`arena-button-primary px-6 self-end
                    ${!message.trim() || sending ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  {sending ? '...' : '⚔️'}
                </button>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-gray-500 font-rajdhani mb-3">DEBATE COMPLETED</p>
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={() => setShowVerdict(true)}
                    className="arena-button-primary px-6 py-2 text-sm"
                  >
                    VIEW VERDICT
                  </button>
                  <button
                    onClick={() => navigate('/arena')}
                    className="arena-button-ghost px-6 py-2 text-sm"
                  >
                    NEW BATTLE
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar - Persuasion & Audience */}
        <div className="hidden xl:block w-80 border-l border-gray-800/50 overflow-y-auto">
          <PersuasionMap
            persuasionMap={persuasionMap}
            history={debate.persuasionHistory}
          />
          <AudiencePanel reactions={audienceReactions} />
        </div>
      </div>

      {/* Verdict Overlay */}
      <AnimatePresence>
        {showVerdict && debate.verdict && (
          <VerdictOverlay
            verdict={debate.verdict}
            opponent={opponent}
            user={user}
            onClose={() => setShowVerdict(false)}
            onRematch={() => navigate('/arena')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
