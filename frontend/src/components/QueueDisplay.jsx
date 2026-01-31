import React from 'react';
import '../styles/QueueDisplay.css';

function QueueDisplay({ queue, nextUsers }) {
  return (
    <div className="queue-section">
      <h2>Current Queue</h2>
      <div className="queue-count">
        Total in Queue: <strong>{queue.length}</strong>
      </div>

      <div className="queue-list">
        {queue.slice(0, 10).map((user) => (
          <div key={user.userId} className="queue-item">
            <span className="position">{user.position}</span>
            <span className="user-id">{user.userId.substring(0, 8)}</span>
          </div>
        ))}
      </div>

      {nextUsers.length > 0 && (
        <div className="next-users">
          <h3>Called for Boarding:</h3>
          {nextUsers.map((userId) => (
            <div key={userId} className="called-user">
              {userId.substring(0, 8)}...
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default QueueDisplay;
