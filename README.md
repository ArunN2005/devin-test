# ⚔️ ARGUWAR — Where Arguments Become Sport

> The platform where ideas compete. Battle AI legends. Destroy fallacies. Climb the ranks.

![ARGUWAR](https://img.shields.io/badge/ARGUWAR-Where_Arguments_Become_Sport-00f0ff?style=for-the-badge&labelColor=0a0a0f)

## What is ARGUWAR?

ARGUWAR is a competitive debate platform that combines:
- **AI Opponents** — Battle legendary personas like Socrates, Nietzsche, and more
- **Real-time Scoring** — Logic, evidence, persuasion, consistency, emotional appeal
- **Fallacy Detection** — Live detection of ad hominem, strawman, false dilemma, and more
- **Persuasion Map** — See which audience segments your arguments resonate with
- **ELO Rankings** — Competitive ranking system from Novice to Titan
- **Audience System** — AI-simulated crowd reactions from diverse demographics

## Features

### Debate Modes
- ⚡ **Casual Mode** — Fast, fun arguments
- 🎯 **Serious Mode** — Structured debates with evidence
- ⚖️ **Courtroom Mode** — Two sides + AI Judge
- 🔥 **1v1 Boss Battle** — Face legendary AI opponents

### AI Opponents
- 🏛️ **Socrates** — The Questioner (Socratic method master)
- 🚀 **Tech Visionary AI** — The Disruptor (first-principles thinker)
- ⚖️ **The Prosecutor** — Legal Eagle (evidence-obsessed)
- 📚 **The Professor** — Academic Authority (data-driven)
- 🎭 **The Strategist** — Master Tactician (witty & sharp)
- 🌑 **Nietzsche** — The Abyss Gazer (paradigm-shattering)

### Live Analytics
- 📊 Persuasion Map with demographic breakdown
- 🎯 Real-time fallacy detection with confidence scores
- 📈 Score tracking across 5 dimensions
- 👥 AI-simulated audience reactions

### Ranking System
- 🌱 Novice → 💬 Debater → 📜 Rhetorician → 🎯 Tactician → 🏛️ Philosopher → 🔥 Demagogue → 👑 Titan

## Tech Stack

### Frontend
- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Recharts
- React Router
- Socket.IO Client

### Backend
- Node.js + Express
- Socket.IO
- In-memory data store (MongoDB-ready structure)
- Custom AI evaluation engine

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Install all dependencies
npm run install:all

# Start development (both client & server)
npm run dev
```

The client runs on `http://localhost:5173` and the server on `http://localhost:3001`.

### Individual Commands

```bash
# Client only
cd client && npm run dev

# Server only
cd server && npm run dev

# Build for production
npm run build
```

## Project Structure

```
arguwar/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages
│   │   ├── hooks/          # Custom React hooks
│   │   └── utils/          # Constants & helpers
│   └── public/
├── server/                 # Node.js backend
│   ├── ai/                 # AI evaluation engine
│   │   ├── evaluator.js    # Argument scoring
│   │   ├── fallacyDetector.js
│   │   ├── opponents.js    # AI personas
│   │   └── persuasionScorer.js
│   ├── models/             # Data models
│   ├── routes/             # API routes
│   ├── services/           # Business logic
│   └── socket/             # WebSocket handlers
└── package.json
```

## Architecture

ARGUWAR uses a simulated AI evaluation engine that:
1. **Scores arguments** across 5 dimensions using NLP heuristics
2. **Detects fallacies** using pattern matching (extensible to ML models)
3. **Simulates audience reactions** based on demographic modeling
4. **Generates opponent responses** with distinct personality styles
5. **Calculates ELO changes** using standard chess rating formulas

The architecture is designed for easy integration with:
- OpenAI / Claude APIs for real AI opponents
- MongoDB for persistent storage
- Redis for real-time caching
- Vector DBs for debate memory

## License

MIT
