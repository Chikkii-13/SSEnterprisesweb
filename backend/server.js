
  const express = require("express");
  const cors = require("cors");
  const axios = require("axios");
  const path = require("path");

  require("dotenv").config({
    path: path.join(__dirname, ".env")
  });

  const connectDB = require("./config/db");
  const authRoutes = require("./routes/authRoutes");
  const parcelRoutes = require("./routes/parcelRoutes");

  const app = express();

  app.use(cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173"
    ],
    credentials: true
  }));

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API routes
  app.use("/api/auth", authRoutes);
  app.use("/api/parcels", parcelRoutes);

  // Start server after database connection
  const PORT = process.env.PORT || 5000;

  const startServer = async () => {
    try {
      await connectDB();

      app.listen(PORT, () => {
        console.log(`SS Enterprises backend running on port ${PORT}`);
      });
    } catch (error) {
      console.error("Server startup failed:", error.message);
    }
  };

  startServer();
