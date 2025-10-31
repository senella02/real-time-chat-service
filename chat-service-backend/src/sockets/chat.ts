import Message from "../models/Message";
import User from "../models/User";
import Group from "../models/Group";
import { Server, Socket } from "socket.io";

const onlineUsers = new Map<string, string>(); // socketId -> userId

export function handleSocketConnection(io: Server, socket: Socket) {
  console.log("User connected:", socket.id);

  socket.on("join", async (userId) => {
    onlineUsers.set(socket.id, userId);
    await User.findByIdAndUpdate(userId, { isOnline: true });
    io.emit("onlineUsers", Array.from(onlineUsers.values()));
  });

  socket.on("privateMessage", async ({ senderId, receiverId, text }) => {
    const message = await Message.create({
      sender: senderId,
      receiver: receiverId,
      text,
    });
    io.to(receiverId).emit("privateMessage", message);
  });

  socket.on("joinGroup", async ({ groupId, userId }) => {
    socket.join(groupId);
    await Group.findByIdAndUpdate(groupId, { $addToSet: { members: userId } });
  });

  socket.on("groupMessage", async ({ senderId, groupId, text }) => {
    const message = await Message.create({
      sender: senderId,
      group: groupId,
      text,
    });
    io.to(groupId).emit("groupMessage", message);
  });

  socket.on("disconnect", async () => {
    const userId = onlineUsers.get(socket.id);
    if (userId) {
      await User.findByIdAndUpdate(userId, { isOnline: false });
      onlineUsers.delete(socket.id);
      io.emit("onlineUsers", Array.from(onlineUsers.values()));
    }
  });
}
