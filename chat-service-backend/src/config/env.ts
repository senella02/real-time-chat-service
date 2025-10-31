import dotenv from "dotenv";

// Load environment variables
dotenv.config();

export const env = {
  // Server Configuration
  PORT: parseInt(process.env.PORT || "3000", 10),
  NODE_ENV: process.env.NODE_ENV || "development",
  HOST: "0.0.0.0", // Listen on all network interfaces

  // MongoDB Configuration
  MONGODB_URI:
    process.env.MONGODB_URI || "mongodb://localhost:27017/chat-service",

  // CORS Configuration
  CORS_ORIGIN: process.env.CORS_ORIGIN || "*",

  // Socket.IO Configuration
  SOCKET_PING_TIMEOUT: parseInt(process.env.SOCKET_PING_TIMEOUT || "60000", 10),
  SOCKET_PING_INTERVAL: parseInt(
    process.env.SOCKET_PING_INTERVAL || "25000",
    10
  ),
} as const;
