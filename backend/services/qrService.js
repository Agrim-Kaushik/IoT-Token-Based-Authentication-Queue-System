const QRCode = require('qrcode');
const { v4: uuidv4 } = require('uuid');
const config = require('../config');
const displayTokenStore = require('../models/displayToken');

// Generate new QR code session
async function generateQRSession() {
  const sessionId = uuidv4();
  const timestamp = Date.now();
  const qrUrl = `${config.BASE_URL}/register/${sessionId}`;
  
  try {
    const qrCodeDataURL = await QRCode.toDataURL(qrUrl, {
      width: config.QR_CODE_OPTIONS.width,
      margin: config.QR_CODE_OPTIONS.margin
    });
    
    const token = {
      sessionId,
      timestamp,
      qrCodeDataURL,
      used: false
    };
    
    // Update the current display token
    displayTokenStore.currentDisplayToken = token;
    
  return token;
  } catch (err) {
    console.error('QR generation error:', err);
    throw err;
  }
}

// Generate QR code for user verification
async function generateUserQR(userId) {
  const userQRUrl = `${config.BASE_URL}/verify/${userId}`;
  return await QRCode.toDataURL(userQRUrl, { width: config.QR_CODE_OPTIONS.width });
}

module.exports = {
  generateQRSession,
  generateUserQR
};

