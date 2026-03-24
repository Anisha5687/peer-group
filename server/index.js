const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

// Routes
const groupRoutes = require("./routes/groupRoutes");
const messageRoutes = require("./routes/MessageRoutes");
const uploadRoutes = require("./routes/upload");
const profileRoutes = require("./routes/profile");

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ Routes
app.use("/groups", groupRoutes);
app.use("/messages", messageRoutes);
app.use("/upload", uploadRoutes);
app.use("/profile", profileRoutes); // profile route

// ✅ MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/studysync")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// ✅ HTTP + Socket.IO
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

// ✅ Socket.IO events
io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("joinGroup", (groupId) => {
    socket.join(groupId);
    console.log(`User joined group ${groupId}`);
  });

  socket.on("sendMessage", (data) => {
    io.to(data.groupId).emit("receiveMessage", data);
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

// ✅ Start server
const PORT = 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));