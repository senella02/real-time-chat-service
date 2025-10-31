// Events sent *from client → server*
export interface ClientToServerEvents {
  join: (userId: string) => void;
  privateMessage: (data: {
    senderId: string;
    receiverId: string;
    text: string;
  }) => void;
  joinGroup: (data: { groupId: string; userId: string }) => void;
  groupMessage: (data: {
    senderId: string;
    groupId: string;
    text: string;
  }) => void;
  disconnect: () => void;
}

// Events sent *from server → client*
export interface ServerToClientEvents {
  onlineUsers: (userIds: string[]) => void;
  privateMessage: (data: {
    senderId: string;
    text: string;
    createdAt: string;
  }) => void;
  groupMessage: (data: {
    senderId: string;
    groupId: string;
    text: string;
    createdAt: string;
  }) => void;
}
