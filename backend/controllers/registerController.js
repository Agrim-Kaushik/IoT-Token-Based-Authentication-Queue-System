const sessionService = require("../services/sessionService");
const qrService = require("../services/qrService");
const queueStore = require("../models/queue");
const config = require("../config");

// User registers by opening QR URL
async function registerUser(req, res, io) {
  const { sessionId } = req.params;

  try {
    const { userId, userTimestamp, newQRData } =
      await sessionService.registerUser(sessionId);

    // Broadcast new QR to all connected displays
    io.emit("qr-update", newQRData);

    // Generate user verification QR
    const userQRCode = await qrService.generateUserQR(userId);

    // Send user their verification page with embedded QR
    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Boarding Token</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif; 
            text-align: center; 
            padding: 20px;
            background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
            color: #1e3a8a;
            min-height: 100vh;
            margin: 0;
          }
          .container { 
            background: #ffffff; 
            border-radius: 15px; 
            padding: 30px; 
            max-width: 400px; 
            margin: 0 auto;
            box-shadow: 0 10px 40px rgba(59, 130, 246, 0.2);
            border: 2px solid #93c5fd;
            color: #1e3a8a;
          }
          .qr-code { 
            margin: 20px 0; 
            padding: 15px;
            background: #eff6ff;
            border-radius: 10px;
            border: 2px solid #93c5fd;
          }
          .qr-code img {
            border: 2px solid #3b82f6;
            border-radius: 8px;
            background: white;
            padding: 5px;
          }
          .position { 
            font-size: 24px; 
            margin: 15px 0; 
            color: #3b82f6;
            font-weight: bold;
          }
          h1 { 
            color: #1e3a8a; 
            margin-bottom: 10px; 
          }
          .info { 
            color: #1e40af; 
            font-size: 14px; 
            margin: 10px 0; 
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>✓ Registered Successfully</h1>
          <p class="info">Show this QR code when called for boarding</p>
          <div class="qr-code">
            <img src="${userQRCode}" alt="Your Boarding Token" />
          </div>
          <div class="position">Queue Position: ${
            queueStore.boardingQueue.length
          }</div>
          <p class="info">Token ID: ${userId.substring(0, 8)}...</p>
        </div>
      </body>
      </html>
    `);
  } catch (error) {
    return res.status(400).send("Invalid or expired QR code");
  }
}

module.exports = {
  registerUser,
};
