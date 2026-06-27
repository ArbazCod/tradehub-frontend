import { io } from "socket.io-client";

let socket = null;

export const connectSocket = () => {
  const token = localStorage.getItem("token");

  if (!token) return null;

  if (socket?.connected) {
    return socket;
  }

  // Remove "/api" because Socket.IO connects to the server root
  const socketURL =
    import.meta.env.VITE_API_URL.replace(
      "/api",
      ""
    );

  socket = io(socketURL, {
    auth: {
      token,
    },
    transports: ["websocket"],
    withCredentials: true,
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
  });

  socket.on("connect", () => {
    console.log(
      "✅ Socket Connected:",
      socket.id
    );
  });

  socket.on(
    "socket:connected",
    (data) => {
      console.log(
        "Socket Connected:",
        data
      );
    }
  );

  socket.on("disconnect", (reason) => {
    console.log(
      "❌ Socket Disconnected:",
      reason
    );
  });

  socket.on("connect_error", (error) => {
    console.error(
      "Socket Connection Error:",
      error.message
    );
  });

  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};