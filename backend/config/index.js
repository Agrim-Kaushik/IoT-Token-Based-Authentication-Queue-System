const dotenv = require('dotenv');

dotenv.config();

const config = {
  BASE_URL:"http://localhost:5000",
  PORT: 5000,
  CORS_ORIGIN: "*",
  CORS_METHODS: ["GET", "POST"],
  QR_CODE_OPTIONS: {
    width: 300,
    margin: 2
  }
};

module.exports = config;

