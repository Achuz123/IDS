import express from "express";
import { Server } from "socket.io";
import http from "http";

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(express.json());

app.post("/alerts", (req, res) => {
  io.emit("alert", req.body);
  res.sendStatus(200);
});

io.on("connection", (socket) => {
  console.log("Frontend connected");
});

server.listen(5000, () => console.log("Backend running on port 5000"));
