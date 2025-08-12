// jshint esversion:6
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const goalRoutes = require("./routes/goalRoutes");
const http = require("http");
const WebSocket = require("ws");
dotenv.config();
const path = require("path");
const app = express();
const PORT = process.env.PORT || 4000;

// Serve static files from the "uploads" directory
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// CORS (allow frontend to access API)
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  tls: true,
});
mongoose.connection.on("connected", () => {
  console.log("Connected to MongoDB");
});
mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err);
});

// Routes
const userRoutes = require("./routes/userRoutes");
// const goalRoutes = require("./routes/goalRoutes"); // ✅ Import goalRoutes
app.use("/api/users", userRoutes);
app.use("/api/goals", goalRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send({ error: "Something went wrong!" });
});

// 👇 NEW: Message model (optional example)
const Message = mongoose.model('Message', {
  text: String,
  createdAt: { type: Date, default: Date.now }
});

// 👇 NEW: Create HTTP server and WebSocket server
const server = http.createServer(app);
const wss = new WebSocket.Server({ server, path: "/ws" });

// 👇 NEW: WebSocket logic
wss.on("connection", (ws) => {
  console.log("WebSocket client connected");

  ws.on("message", async (message) => {
    console.log("Received message:", message);

    // Save message to MongoDB (optional)
    const newMsg = new Message({ text: message });
    await newMsg.save();

    // Broadcast message to all connected clients
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  });

  ws.send("Welcome to the WebSocket server!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
