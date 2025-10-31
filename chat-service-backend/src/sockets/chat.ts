import { Server, Socket } from "socket.io";
import { ServerToClientEvents, ClientToServerEvents } from "shared";

// Store online users: socketId -> userId
const onlineUsers = new Map<string, string>();
// Store user's socket: userId -> socketId (for private messaging)
const userSockets = new Map<string, string>();

export function handleSocketConnection(
  io: Server<ClientToServerEvents, ServerToClientEvents>,
  socket: Socket<ClientToServerEvents, ServerToClientEvents>
) {
  socket.on("join", async (userId) => {});

  socket.on("privateMessage", async ({ senderId, receiverId, text }) => {
    //TODO
  });

  socket.on("joinGroup", async ({ groupId, userId }) => {
    //TODO
  });

  socket.on("groupMessage", async ({ senderId, groupId, text }) => {
    //TODO
  });

  socket.on("disconnect", async () => {
    //TODO
  });
}
