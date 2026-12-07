
const express = require("express");
const cors = require("cors");
const axios = require("axios");
const path = require("path");
const mongoose = require("mongoose");

require("dotenv").config({
  path: path.join(__dirname, ".env")
});

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
  ],
  credentials: true
}));

app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("SS Enterprises Backend is Running!");
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    server: "Running",
    database:
      mongoose.connection.readyState === 1
        ? "Connected"
        : "Disconnected"
  });
});

// AfterShip configuration
const AFTERSHIP_API_KEY = process.env.AFTERSHIP_API_KEY;

const AFTERSHIP_BASE_URL =
  "https://api.aftership.com/tracking/2026-07";

const aftershipHeaders = {
  "as-api-key": AFTERSHIP_API_KEY,
  "Content-Type": "application/json"
};

// Track parcel
app.post("/api/tracking/track", async (req, res) => {
  try {
    const { trackingNumber } = req.body;

    if (!trackingNumber) {
      return res.status(400).json({
        success: false,
        message: "Tracking number is required"
      });
    }

    let trackingResponse;

    // Find existing tracking
    try {
      trackingResponse = await axios.get(
        `${AFTERSHIP_BASE_URL}/trackings/trackon/${encodeURIComponent(trackingNumber)}`,
        { headers: aftershipHeaders }
      );
    } catch (error) {
      if (error.response?.status !== 404) {
        throw error;
      }
    }

    // Create tracking if not found
    if (!trackingResponse) {
      trackingResponse = await axios.post(
        `${AFTERSHIP_BASE_URL}/trackings`,
        {
          tracking: {
            slug: "trackon",
            tracking_number: trackingNumber
          }
        },
        { headers: aftershipHeaders }
      );
    }

    const tracking =
      trackingResponse.data?.data?.tracking;

    if (!tracking) {
      return res.status(404).json({
        success: false,
        message: "Tracking details not found"
      });
    }

    const checkpoints = tracking.checkpoints || [];

    const events = checkpoints.map((checkpoint) => ({
      date: checkpoint.checkpoint_time || "",
      location: checkpoint.location || "",
      message: checkpoint.message || "",
      status: checkpoint.tag || ""
    }));

    res.json({
      success: true,
      trackingNumber: tracking.tracking_number,
      referenceNumber: tracking.order_id || "",
      carrier: tracking.slug || "Trackon",
      status: tracking.tag || "Pending",
      currentLocation:
        checkpoints.length > 0
          ? checkpoints[checkpoints.length - 1].location
          : "",
      bookingDate: tracking.ship_date || "",
      expectedDelivery: tracking.expected_delivery || "",
      events,
      proofOfDelivery: tracking.signed_by || ""
    });

  } catch (error) {
    console.error(
      "Tracking Error:",
      error.response?.data || error.message
    );

    res.status(500).json({
      success: false,
      message: "Unable to track parcel",
      error: error.response?.data || error.message
    });
  }
});

// Start server after database connection
const startServer = async () => {
  try {
    console.log(
      "Mongo URI loaded:",
      Boolean(process.env.MONGO_URI)
    );

    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from .env");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from .env");
    }

    if (!AFTERSHIP_API_KEY) {
      console.warn("Warning: AfterShip API key is missing");
    }

    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(
        `SS Enterprises backend running on port ${PORT}`
      );
    });

  } catch (error) {
    console.error(
      "Server startup failed:",
      error.message
    );

    process.exit(1);
  }
};

startServer();
