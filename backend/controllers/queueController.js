const queueService = require('../services/queueService');

// Get current queue status
function getQueue(req, res) {
  const queueStatus = queueService.getQueueStatus();
  res.json(queueStatus);
}

// Get next N users for boarding
function getNext(req, res, io) {
  const count = parseInt(req.params.count);
  const result = queueService.getNextUsers(count);
  
  io.emit('users-called', { users: result.users });
  res.json({ users: result.users });
}

module.exports = {
  getQueue,
  getNext
};

