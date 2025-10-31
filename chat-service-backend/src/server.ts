import http from "http";
import app from "./app";
import { Server } from "socket.io";
import { handleSocketConnection } from "./sockets/chat";
import { ServerToClientEvents, ClientToServerEvents } from "shared";
import { env } from "./config/env";
import { displayConnectionInfo } from "./utils/network";

const server = http.createServer(app);

// Configure Socket.IO with network settings
const io = new Server<ClientToServerEvents, ServerToClientEvents>(server, {
  cors: {
    origin: env.CORS_ORIGIN,
    methods: ["GET", "POST"],
    credentials: true,
  },
  pingTimeout: env.SOCKET_PING_TIMEOUT,
  pingInterval: env.SOCKET_PING_INTERVAL,
});

// Handle Socket.IO connections
io.on("connection", (socket) => handleSocketConnection(io, socket));

// Start server on all network interfaces (0.0.0.0)
server.listen(env.PORT, env.HOST, () => {
  displayConnectionInfo(env.PORT);
});
