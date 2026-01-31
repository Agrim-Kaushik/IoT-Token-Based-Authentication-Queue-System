const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const config = require("./config");
const setupRoutes = require("./api");
const setupSocketHandlers = require("./socket");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: config.CORS_ORIGIN,
    methods: config.CORS_METHODS,
    credentials: true,
  },
});

app.use(cors());
app.use(express.json());

// Setup routes
setupRoutes(app, io);

// Setup socket handlers
setupSocketHandlers(io);

const PORT = config.PORT;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
