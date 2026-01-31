import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import axios from 'axios';
import QueueDisplay from '../components/QueueDisplay';
import SeatStatus from '../components/SeatStatus';
import '../styles/Dashboard.css';

const socket = io('http://localhost:5000');

function UserDashboard() {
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

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>View Yourself Here !</h1>
      </header>

      <div className="dashboard-container">
        <SeatStatus seatStatus={seatStatus} availableSeats={availableSeats} />
        <QueueDisplay queue={queue} nextUsers={nextUsers} />
      </div>
    </div>
  );
}

export default UserDashboard;
