const seatService = require('../services/seatService');

// Endpoint for ESP32 to update seat states
function updateSeats(req, res, io) {
  const { seats } = req.body; // expects an array of 4 boolean

  console.log('Received seat data:', seats);
  
  try {
    const result = seatService.updateSeats(seats);
    
    // Notify all connected clients via WebSocket
    io.emit('seat-update', result);
    
    res.json({ success: true, availableCount: result.availableCount });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

// Endpoint to get current seat state
function getSeats(req, res) {
  const result = seatService.getSeatStatus();
  res.json(result);
}

module.exports = {
  updateSeats,
  getSeats
};

