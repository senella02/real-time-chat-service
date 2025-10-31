import http from "http";
import app from "./app";
import { Server } from "socket.io";
import { handleSocketConnection } from "./sockets/chat";
import { ServerToClientEvents, ClientToServerEvents } from "shared";

const server = http.createServer(app);

const io = new Server<ClientToServerEvents, ServerToClientEvents>(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

io.on("connection", (socket) => handleSocketConnection(io, socket));

server.listen(3000, () => console.log("Server running on port 3000"));
