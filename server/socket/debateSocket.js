const { startDebate, processUserMessage } = require('../services/debateService');

function setupDebateSocket(io) {
  io.on('connection', (socket) => {
    console.log(`⚔️  Warrior connected: ${socket.id}`);

    socket.on('start_debate', (config, callback) => {
      try {
        const debate = startDebate(config);
        socket.join(`debate:${debate.id}`);
        callback({ success: true, debate });
      } catch (error) {
        callback({ success: false, error: error.message });
      }
    });

    socket.on('send_message', ({ debateId, message }, callback) => {
      try {
        const result = processUserMessage(debateId, message);
        if (!result) {
          callback({ success: false, error: 'Debate not found or completed' });
          return;
        }

        io.to(`debate:${debateId}`).emit('debate_update', result);
        callback({ success: true, result });
      } catch (error) {
        callback({ success: false, error: error.message });
      }
    });

    socket.on('join_debate', (debateId) => {
      socket.join(`debate:${debateId}`);
    });

    socket.on('audience_reaction', ({ debateId, reaction }) => {
      io.to(`debate:${debateId}`).emit('audience_reaction', reaction);
    });

    socket.on('disconnect', () => {
      console.log(`👋 Warrior disconnected: ${socket.id}`);
    });
  });
}

module.exports = { setupDebateSocket };
