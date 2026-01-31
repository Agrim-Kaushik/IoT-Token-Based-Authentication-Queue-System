const queueStore = require('../models/queue');
const calledUsersStore = require('../models/calledUsers');

// Get current queue status
function getQueueStatus() {
  return {
    total: queueStore.boardingQueue.length,
    queue: queueStore.boardingQueue.map((item, index) => ({
      position: index + 1,
      userId: item.userId,
      joinedAt: item.joinedAt
    }))
  };
}

// Get next N users for boarding
function getNextUsers(count) {
  const nextUsers = queueStore.boardingQueue.slice(0, count);        // peek first N
  queueStore.boardingQueue.splice(0, nextUsers.length);              // remove them from queue

  // Append to calledUsers (not replace)
  calledUsersStore.calledUsers = []
  nextUsers.forEach(u => {
    if (!calledUsersStore.calledUsers.includes(u.userId)) {
      calledUsersStore.calledUsers.push(u.userId);
    }
  });

  return { users: calledUsersStore.calledUsers };
}

module.exports = {
  getQueueStatus,
  getNextUsers
};

