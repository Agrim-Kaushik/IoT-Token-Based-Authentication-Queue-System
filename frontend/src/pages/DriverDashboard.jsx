import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import axios from 'axios';
import QueueDisplay from '../components/QueueDisplay';
import SeatStatus from '../components/SeatStatus';
import '../styles/Dashboard.css';

const socket = io('http://localhost:5000');

function DriverDashboard() {
  const [queue, setQueue] = useState([]);
  const [nextUsers, setNextUsers] = useState([]);
  const [seatStatus, setSeatStatus] = useState([true,true,true,true]);
  const [availableSeats, setAvailableSeats] = useState(4);

  useEffect(() => {
    const queueInterval = setInterval(fetchQueue, 2000);

    socket.on('seat-update', (data) => {
      console.log('Seat update received:', data);
      setSeatStatus(data.seatStatus);
      setAvailableSeats(data.availableCount);
    });

    // Listen for called users from the server
    socket.on('users-called', (data) => {
      setNextUsers(data.users);
    });

    return () => {
      socket.off('seat-update');
      socket.off('users-called');
      clearInterval(queueInterval);
    };
  }, []);

  const fetchQueue = async () => {
    try {
      const response = await axios.get('http://localhost:5000/queue');
      setQueue(response.data.queue);
    } catch (error) {
      console.error('Error fetching queue:', error);
    }
  };

  const getNextUsers = async (count) => {
    try {
      await axios.get(`http://localhost:5000/next/${count}`);
      // Do not setNextUsers here; let the socket event handle it
    } catch (error) {
      console.error('Error fetching next users:', error);
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Driver Dashboard</h1>
      </header>

      <div className="dashboard-container">
        <SeatStatus seatStatus={seatStatus} availableSeats={availableSeats} />
        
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

          <div className="controls">
            <button onClick={() => getNextUsers(availableSeats)}>Call Next</button>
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
      </div>
    </div>
  );
}

export default DriverDashboard;
