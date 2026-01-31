// In-memory storage for active sessions
const activeSessions = new Map(); // sessionId -> {userId, timestamp, status}

module.exports = {
  activeSessions
};

