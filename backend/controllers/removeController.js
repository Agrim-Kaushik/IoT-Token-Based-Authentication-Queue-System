const sessionService = require('../services/sessionService');

// Remove user from queue (admin endpoint)
function removeUser(req, res) {
  const { userId } = req.params;
  const result = sessionService.removeUser(userId);
  
  if (result.success) {
    res.json(result);
  } else {
    res.status(404).json(result);
  }
}

module.exports = {
  removeUser
};

