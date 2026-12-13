 
import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true,
    },
    maxHttpBufferSize: 1e7,
});

io.on("connection", (socket) => {

    console.log("A user connected", socket.id);

    // Join a room
    socket.on("join", (roomId) => {
        socket.join(roomId);
        console.log("User joined room:", roomId);
    });

    // Leave a room
    socket.on("leave", (roomId) => {
        socket.leave(roomId);
        console.log("User left room:", roomId);
    });

    // Send message
    socket.on("send", (packet) => {
        io.to(packet.room).emit("message", packet);
    });

});

server.listen(5050, () => {
    console.log("Server is running at PORT 5050");
});
