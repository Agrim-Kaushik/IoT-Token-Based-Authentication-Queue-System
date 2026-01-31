import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import '../styles/QRPage.css';

const socket = io('http://localhost:5000');

function QRPage() {
  const [qrCode, setQrCode] = useState(null);

  useEffect(() => {
    socket.emit('request-qr');

    socket.on('qr-update', (data) => {
      console.log('QR Code updated:', data.sessionId);
      setQrCode(data.qrCodeDataURL);
    });

    return () => {
      socket.off('qr-update');
    };
  }, []);

  return (
    <div className="qr-page">
      <header className="qr-header">
        <h1>Smart Boarding System</h1>
      </header>

      <div className="qr-container">
        <div className="qr-section">
          <h2>Scan to Join Queue</h2>
          {qrCode ? (
            <div className="qr-display">
              <img src={qrCode} alt="Scan to register" />
              <p className="instruction">
                Scan this QR code with your mobile phone to join the boarding queue
              </p>
            </div>
          ) : (
            <p>Loading QR Code...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default QRPage;
