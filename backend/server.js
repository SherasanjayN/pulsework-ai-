
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import socketAuth from "./middleware/socketAuth.js";
import dotenv from "dotenv";
dotenv.config();

import { createServer } from "node:http";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = createServer(app);

// Attach Socket.IO
const io = new Server(server, {
    cors: {
        origin: [
            "http://localhost:5173",
            "http://localhost:5174"
        ],
        credentials: true
    }
});
//check JWT before allowing connection
io.use(socketAuth);
// When frontend connects
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // When frontend disconnects
    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

// Start backend
async function startServer() {
    try {
        await connectDB();

        server.listen(PORT, "0.0.0.0",() =>{
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
