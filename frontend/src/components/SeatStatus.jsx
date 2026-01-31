import React from 'react';
import '../styles/SeatStatus.css';

function SeatStatus({ seatStatus, availableSeats }) {
  return (
    <div className="seat-section">
      <h2>Seat Availability</h2>
      <p>Available Seats: <strong>{availableSeats}</strong> / {seatStatus.length}</p>
      <div className="seat-grid">
        {seatStatus.map((s, i) => (
          <div key={i} className={`seat ${s ? 'available' : 'occupied'}`}>
            Seat {i + 1}: {s ? '✅ Available' : '❌ Occupied'}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SeatStatus;
