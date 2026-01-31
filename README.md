# IoT Token Based Authentication Queue System

## Project Overview

The **IoT Token Based Authentication Queue Management System For Public Transport** is a comprehensive solution for managing queues and seat availability in real-time. It combines an ESP32 IoT device that monitors physical seat occupancy with a web application featuring real-time updates via WebSockets. The system enables users to register via QR codes, join queues, and allows administrators to manage boarding and verification processes.

**Purpose:** The current transport system suffers from issues of fairness, transparency, and efficiency. Without a verifiable FIFO queue, latecomers often board before those who have waited the longest, creating a daily cycle where patience is punished and aggression is rewarded. Commuters also lack real-time visibility into seat availability, turning every ride into a stressful gamble that wastes time and erodes trust. What should be a simple and predictable utility instead resembles a chaotic, rule-less process that consistently disadvantages even the most disciplined users.

This system addresses these challenges by streamlining crowd and queue management through real-time visibility into seat availability and queue status. It restores fairness, clarity, and reliability, making it ideal for transportation hubs, waiting areas, and any facility that requires efficient, transparent queue and capacity management..

---

## Key Features

- **Real-Time Queue Management**: Monitor queue with live updates
- **QR Code Registration**: Users can quickly register and join queues by scanning QR codes
- **IoT Seat Monitoring**: Arduino ESP32 device monitors physical seat availability and reports status to the server
- **User Dashboard**: Display queue position and real-time updates for end users
- **Driver/Admin Dashboard**: Manage boarding, verify users, and view seat status in real-time
- **WebSocket Communication**: Instant updates via Socket.io
- **Seat Status Tracking**: Real-time monitoring of 4 physical seats via IoT hardware

---

## Tech Stack

### Backend

- **Node.js**
- **Express.js** 
- **Socket.io** 
- **QRCode** - QR code generation

### Frontend

- **React** 
- **Socket.io Client** - WebSocket client
- **Axios** 
- **CSS**

### Hardware (IoT)

- **ESP32 Microcontroller** 
- **4 Digital Push Buttons** - Seat sensors

---

## Prerequisites and System Requirements

### Backend & Frontend Requirements

- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher
- **npm packages**: See `backend/package.json` and `frontend/package.json`

### Hardware Requirements

- **ESP32** (compatible microcontroller with WiFi)
- **4 Digital Push Buttons** (for seat detection)
- **Network Connection**: For all devices (ESP32, backend, frontend)

### Network Requirements

- **Backend Server**: Accessible from frontend and IoT device (can be behind ngrok for remote access)
- **IoT Device**: Same network and an accessible backend URL to send live seat updates

---

## Setup and Installation

### 1. Clone and Navigate to Project

```bash
cd IoT-Token-Based-Authentication-Queue-System
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file in backend (optional, uses defaults from config/index.js but preferred to make)
# BASE_URL=https://your-ngrok-url.ngrok.io (expose the backend server port using ngrok https <port>)

```

**About ngrok (for remote IoT device access):**
- ngrok creates a public tunnel to your local backend server
- After installation, to expose port 5000:
  ```bash
  ngrok https 5000
  ```
- This will show a URL like: `https://abc123-xyz.ngrok.io`
- Use this URL in the ESP32 sketch `SERVER_URL` and also update it with BASE_URL in .env file

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install
```

### 4. ESP32 Setup

1. **Install Arduino IDE** 
2. **Add ESP32 board support** to Arduino IDE:
3. **Install Required Libraries**:
     - `ArduinoJson`
     - `WiFi` (usually pre-installed)
     - `HTTPClient` (usually pre-installed)

4. **Configure Arduino Sketch** (`sketch_nov12a/sketch_nov12a.ino`):
   - Edit the WiFi credentials:
     ```cpp
     const char *SSID = "Your-Network-Name";
     const char *PASSWORD = "Your-Network-Password";
     const char *SERVER_URL = "ngrok-tunnel-URL_OR_backend-URL/update-seats";
     ```
   - Configure seat pins if needed (default: pins 18, 19, 21, 23)

5. **Upload the code to ESP32**:

---

## Running the Project Locally

### Terminal 1: Start Backend Server

```bash
cd backend
npm run dev
```

The backend will:

- Listen on port 5000
- Accept connections from frontend and IoT devices
- Provide REST API endpoints for queue and seat management
- Manage WebSocket connections for real-time updates

### Terminal 2: Start Frontend Development Server

```bash
cd frontend
npm run dev
```

Access the application:

- **QR Registration Page**: http://localhost:5173/
- **User Dashboard**: http://localhost:5173/user
- **Driver/Admin Dashboard**: http://localhost:5173/driver

### Terminal 3: ESP32 Serial Monitor (Optional)

Monitor IoT device status:

- Open Arduino IDE
- Tools → Serial Monitor
- Set baud rate to 115200
- You'll see WiFi connection status and HTTP requests

---

## Usage Examples

### User Registration Flow

1. **User scans QR code** 
2. **System generates sessionId** and QR code
3. **User is added to queue** with unique userId
4. **Real-time updates** as users board

### Driver/Admin Operations

1. **Access Driver Dashboard** at `/driver`
2. **View current queue** and seat status
3. **Call next user** - fetches next user(s) from queue based on the number of available seats
4. **Verify user** - confirms user
5. **Remove user** - user removed from queue 

---

## Common Troubleshooting

### IoT/ESP32 Issues

**Issue: "WiFi connection fails"**

- Solution: Verify SSID and PASSWORD in sketch are correct

**Issue: "HTTP POST to server fails"**

- Solution: Check SERVER_URL is correct and accessible
- Verify backend server is running
- If using ngrok, make sure backend server port is exposed and update the tunnel URL 
- Check firewall allows outbound connections

**Issue: "Seat status not updating"**

- Solution: Verify pins 18, 19, 21, 23 are correctly connected to sensors
- View Arduino Serial Monitor at 115200 baud to see debug messages

### Database/Persistence

**Issue: "Data resets when server restarts"**

- Note: This system uses in-memory storage by default
- All queue and seat data is lost on server restart
- This is by design for development; implement persistent storage (MongoDB, PostgreSQL) for production

---

## Limitations

### Limitations

1. **In-Memory Storage**: No persistent database; data lost on server restart
2. **No User Authentication**: No login/password system; relies on QR codes for identification
3. **Limited Scalability**: WebSocket approach may not scale beyond thousands of concurrent users
4. **Single Gateway**: System manages one boarding point; doesn't support multiple exits
5. **Basic Sensors**: Uses simple digital inputs
6. **No Analytics**: No historical data or reporting functionality

---

## Future Enhancements Scope

- Add persistent database (MongoDB/PostgreSQL)
- Implement user authentication and authorization
- Add multiple boarding gates/exits
- Create analytics and reporting dashboard
- Implement mobile app (React Native)
- Add SMS/Email notifications
- Support multiple seat groups/vehicles
- Add real-time analytics to driver dashboard

---

**Last Updated**: January 2026
