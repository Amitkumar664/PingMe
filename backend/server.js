import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import protect from "./middleware/authMiddleware.js";


dotenv.config();

// create app FIRST ✅
const app = express();
const server = http.createServer(app);

// connect DB
connectDB();

// middleware
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);

app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "Protected route accessed 🔐",
    user: req.user,
  });
});

// socket setup
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("sendMessage", (data) => {
    io.emit("receiveMessage", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

// test route
app.get("/", (req, res) => {
  res.send("PingMe Backend Running 🚀");
});

// start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});