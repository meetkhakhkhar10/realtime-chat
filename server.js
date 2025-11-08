import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

let history = [];

io.on("connection", (socket) => {
  console.log("New user connected:", socket.id);

  socket.emit("history", history);

  socket.on("message", (data) => {
    const msg = { user: data.user || "Guest", text: data.text, ts: Date.now() };
    history.push(msg);
    if (history.length > 200) history.shift();
    io.emit("message", msg);
  });

  socket.on("disconnect", () => console.log("User left:", socket.id));
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
