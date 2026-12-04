const express = require("express");
const cors = require("cors");
const axios = require("axios");
const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, ".env")
});

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
  ]
}));

app.use(express.json());

const PORT = 5000;
const AFTERSHIP_URL = "https://api.aftership.com/tracking/2026-07";
const API_KEY = process.env.AFTERSHIP_API_KEY;

const aftership = axios.create({
  baseURL: AFTERSHIP_URL,
  headers: {
    "Content-Type": "application/json",
    "as-api-key": API_KEY
  }
});

async function findTracking(number) {
  const response = await aftership.get("/trackings", {
    params: {
      tracking_numbers: number,
      slug: "trackon"
    }
  });

  const trackings = response.data?.data?.trackings || [];

  return trackings.length > 0 ? trackings[0] : null;
}

async function createTracking(number) {
  const response = await aftership.post("/trackings", {
    tracking_number: number,
    slug: "trackon"
  });

  return response.data?.data?.tracking;
}

async function getTrackingDetails(id) {
  const response = await aftership.get(`/trackings/${id}`);

  return response.data?.data?.tracking;
}

function formatDate(dateValue) {
  if (!dateValue) return "";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  return date.toLocaleDateString("en-IN");
}

function formatTime(dateValue) {
  if (!dateValue) return "";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

app.post("/api/tracking/track", async (req, res) => {
  try {
    const { trackingNumber, trackingType } = req.body;

    console.log("Tracking request received:", {
      trackingNumber,
      trackingType
    });

    if (!trackingNumber || !trackingNumber.trim()) {
      return res.status(400).json({
        success: false,
        message: "Tracking number is required."
      });
    }

    if (trackingType === "reference") {
      return res.status(501).json({
        success: false,
        message:
          "Reference number is different from AWB. Trackon's authorized Order/Ref. No. lookup API is required to search this number."
      });
    }

    if (trackingType !== "awb") {
      return res.status(400).json({
        success: false,
        message: "Invalid tracking type."
      });
    }

    if (!API_KEY) {
      return res.status(500).json({
        success: false,
        message: "AfterShip API key is missing in backend .env file."
      });
    }

    let tracking = await findTracking(trackingNumber.trim());

    if (!tracking) {
      tracking = await createTracking(trackingNumber.trim());
    }

    if (!tracking || !tracking.id) {
      return res.status(404).json({
        success: false,
        message: "Tracking record not found."
      });
    }

    const result = await getTrackingDetails(tracking.id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Tracking details are not available."
      });
    }

    const checkpoints = result.checkpoints || [];

    const events = checkpoints
      .map((checkpoint) => ({
        status:
          checkpoint.message ||
          checkpoint.tag ||
          "Shipment Update",

        location:
          [
            checkpoint.city,
            checkpoint.state,
            checkpoint.country_name
          ]
            .filter(Boolean)
            .join(", ") || "Location not available",

        date: formatDate(checkpoint.checkpoint_time),
        time: formatTime(checkpoint.checkpoint_time),
        message: checkpoint.message || ""
      }))
      .reverse();

    const proofOfDelivery = (result.proof_of_delivery || [])
      .map((pod) => ({
        type: pod.type,
        url: pod.url
      }))
      .filter((pod) => pod.url);

    return res.json({
      success: true,
      trackingNumber: result.tracking_number,
      carrier: "Trackon",
      status: result.tag || "Information unavailable",
      currentLocation:
        result.last_checkpoint?.location || "",
      bookingDate: result.ship_date
        ? formatDate(result.ship_date)
        : "",
      expectedDelivery:
        result.expected_delivery ||
        "",
      events,
      proofOfDelivery
    });

  } catch (error) {
    console.error(
      "Tracking error:",
      error.response?.data || error.message
    );

    return res.status(
      error.response?.status || 500
    ).json({
      success: false,
      message:
        error.response?.data?.meta?.message ||
        error.response?.data?.message ||
        "Unable to fetch tracking details."
    });
  }
});

app.listen(PORT, () => {
  console.log(`SS Enterprises backend running on port ${PORT}`);
});