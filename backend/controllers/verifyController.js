const sessionService = require('../services/sessionService');
const calledUsersStore = require('../models/calledUsers');

// Verify user at boarding gate
function verifyUser(req, res) {
  const { userId } = req.params;
  const result = sessionService.verifyUser(userId, calledUsersStore.calledUsers);
  
  if (result.success) {
    res.json(result);
  } else {
    res.status(result.message === 'Invalid token' ? 404 : 200).json(result);
  }
}

module.exports = {
  verifyUser
};

