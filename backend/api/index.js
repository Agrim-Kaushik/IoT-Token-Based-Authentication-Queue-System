const registerController = require('../controllers/registerController');
const queueController = require('../controllers/queueController');
const verifyController = require('../controllers/verifyController');
const removeController = require('../controllers/removeController');
const seatController = require('../controllers/seatController');

function setupRoutes(app, io) {
  
  // REST endpoint: User registers by opening QR URL
  app.get('/register/:sessionId', (req, res) => registerController.registerUser(req, res, io));
  
  // Get current queue status
  app.get('/queue', queueController.getQueue);
  
  // Get next N users for boarding
  app.get('/next/:count', (req, res) => queueController.getNext(req, res, io));
  
  // Verify user at boarding gate
  app.get('/verify/:userId', verifyController.verifyUser);
  
  // Remove user from queue (admin endpoint)
  app.post('/remove/:userId', removeController.removeUser);
  
  // Endpoint for ESP32 to update seat states
  app.post('/update-seats', (req, res) => seatController.updateSeats(req, res, io));
  
  // Endpoint to get current seat state
  app.get('/seats', seatController.getSeats);
}

module.exports = setupRoutes;

