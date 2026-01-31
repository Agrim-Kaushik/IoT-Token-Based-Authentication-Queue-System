const qrService = require('../services/qrService');

function setupSocketHandlers(io) {
  io.on('connection', (socket) => {
    // console.log('Client connected:', socket.id);
    
    // Send initial QR code to frontend display
    socket.on('request-qr', async () => {
      const qrData = await qrService.generateQRSession();
      socket.emit('qr-update', qrData);
    });
    
    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });
}

module.exports = setupSocketHandlers;

