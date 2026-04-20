const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const { PORT } = require("./src/config/env");
const connectDB = require("./src/config/db");
const socketHandler = require("./src/sockets");
const callService = require("./src/services/callService");
const authRoutes = require("./src/routes/authRoutes");
const authMiddleware = require("./src/middleware/auth");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

// Security Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use("/api/", limiter);

// Database Connection
connectDB();

// Sockets
socketHandler(io);

// Routes
app.use("/api/auth", authRoutes);

// Calling Endpoint
app.post("/api/start", authMiddleware, async (req, res) => {
  const { numbers } = req.body;
  if (!numbers || !Array.isArray(numbers)) {
    return res.status(400).json({ message: "Invalid numbers format" });
  }

  // Start calling in background
  callService.startCalling(numbers, io);
  
  res.json({ message: "Calling process started in background" });
});

// Health Check
app.get("/api/health", (req, res) => {
  res.send("API is running...");
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
