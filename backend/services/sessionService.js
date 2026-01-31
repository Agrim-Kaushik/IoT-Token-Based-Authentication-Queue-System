const { v4: uuidv4 } = require('uuid');
const sessionsStore = require('../models/sessions');
const queueStore = require('../models/queue');
const displayTokenStore = require('../models/displayToken');
const qrService = require('./qrService');

// Register a new user session
async function registerUser(sessionId) {
  // Verify session hasn't been used
  if (!displayTokenStore.currentDisplayToken || 
      displayTokenStore.currentDisplayToken.sessionId !== sessionId || 
      displayTokenStore.currentDisplayToken.used) {
    throw new Error('Invalid or expired QR code');
  }

  // Mark as used and generate user token
  displayTokenStore.currentDisplayToken.used = true;
  const userId = uuidv4();
  const userTimestamp = Date.now();

  // Store user session
  sessionsStore.activeSessions.set(userId, {
    sessionId,
    timestamp: userTimestamp,
    status: 'pending'
  });

  // Add to queue
  queueStore.boardingQueue.push({
    userId,
    joinedAt: userTimestamp
  });

  // Generate new QR for display
  const newQRData = await qrService.generateQRSession();

  return {
    userId,
    userTimestamp,
    newQRData
  };
}

// Verify user at boarding gate
function verifyUser(userId, calledUsers) {
  if (!calledUsers.includes(userId)) {
    return { success: false, message: "Not called yet" };
  }

  const session = sessionsStore.activeSessions.get(userId);
  if (!session) {
    return { 
      success: false, 
      message: 'Invalid token' 
    };
  }

  // Update status
  session.status = 'boarded';
  session.boardedAt = Date.now();

  return { 
    success: true, 
    message: 'Boarding approved',
    userId 
  };
}

// Remove user from queue
function removeUser(userId) {
  const queueIndex = queueStore.boardingQueue.findIndex(u => u.userId === userId);
  
  if (queueIndex !== -1) {
    queueStore.boardingQueue.splice(queueIndex, 1);
    sessionsStore.activeSessions.delete(userId);
    return { success: true };
  } else {
    return { success: false, message: 'User not found' };
  }
}

module.exports = {
  registerUser,
  verifyUser,
  removeUser
};

