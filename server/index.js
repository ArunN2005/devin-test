const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const debateRoutes = require('./routes/debates');
const userRoutes = require('./routes/users');
const leaderboardRoutes = require('./routes/leaderboard');
const { setupDebateSocket } = require('./socket/debateSocket');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] },
});

app.use(cors());
app.use(express.json());

app.use('/api/debates', debateRoutes);
app.use('/api/users', userRoutes);
app.use('/api/leaderboard', leaderboardRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ARGUWAR Engine Online', version: '1.0.0' });
});

setupDebateSocket(io);

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`⚔️  ARGUWAR Server running on port ${PORT}`);
});
