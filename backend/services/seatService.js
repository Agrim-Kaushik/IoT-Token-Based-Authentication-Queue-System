const seatStore = require('../models/seats');

// Update seat states
function updateSeats(seats) {
  if (!Array.isArray(seats) || seats.length !== 4) {
    throw new Error("Invalid seat data");
  }

  seatStore.seatStatus = seats;
  const availableCount = seatStore.seatStatus.filter(s => s).length;

  return {
    seatStatus: seatStore.seatStatus,
    availableCount
  };
}

// Get current seat state
function getSeatStatus() {
  const availableCount = seatStore.seatStatus.filter(s => s).length;
  return {
    seatStatus: seatStore.seatStatus,
    availableCount
  };
}

module.exports = {
  updateSeats,
  getSeatStatus
};

