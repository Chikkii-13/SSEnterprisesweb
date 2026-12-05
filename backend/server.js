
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

const AFTERSHIP_URL =
  "https://api.aftership.com/tracking/2026-07";

const API_KEY = process.env.AFTERSHIP_API_KEY;

const aftership = axios.create({
  baseURL: AFTERSHIP_URL,
  headers: {
    "Content-Type": "application/json",
    "as-api-key": API_KEY
  }
});

function formatDate(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function formatTime(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

async function findTracking(number) {
  const response = await aftership.get("/trackings", {
    params: {
      tracking_numbers: number,
      slug: "trackon"
    }
  });

  return response.data?.data?.trackings?.[0] || null;
}

async function createTracking(number) {
  const response = await aftership.post("/trackings", {
    tracking_number: number,
    slug: "trackon"
  });

  return response.data?.data?.tracking || null;
}

async function getTrackingDetails(id) {
  const response = await aftership.get(
    `/trackings/${id}`
  );

  return response.data?.data?.tracking || null;
}

async function trackAWB(number) {
  let tracking = await findTracking(number);

  if (!tracking) {
    console.log("New tracking. Creating record...");

    tracking = await createTracking(number);
  } else {
    console.log("Existing tracking found.");
  }

  if (!tracking?.id) {
    throw new Error("Tracking record not found.");
  }

  const result = await getTrackingDetails(tracking.id);

  if (!result) {
    throw new Error("Tracking details not available.");
  }

  const checkpoints = result.checkpoints || [];

  const events = checkpoints
    .map((checkpoint) => ({
      status:
        checkpoint.message ||
        checkpoint.tag ||
        "Shipment Update",

      location: [
        checkpoint.city,
        checkpoint.state,
        checkpoint.country_name
      ]
        .filter(Boolean)
        .join(", ") || "Location not available",

      date: formatDate(checkpoint.checkpoint_time),
      time: formatTime(checkpoint.checkpoint_time)
    }))
    .reverse();

  const proofOfDelivery = (
    result.proof_of_delivery || []
  )
    .map((pod) => ({
      type: pod.type,
      url: pod.url
    }))
    .filter((pod) => pod.url);

  return {
    success: true,

    trackingNumber:
      result.tracking_number || number,

    // This is populated only if the API actually returns it.
    referenceNumber:
      result.reference_number || "",

    carrier: "Trackon",

    status:
      result.tag || "Status unavailable",

    currentLocation:
      result.last_checkpoint?.location || "",

    bookingDate:
      formatDate(result.ship_date),

    expectedDelivery:
      formatDate(result.expected_delivery),

    events,

    proofOfDelivery
  };
}

app.post("/api/tracking/track", async (req, res) => {
  try {
    const {
      trackingNumber,
      trackingType
    } = req.body;

    console.log("Tracking request:", trackingNumber);
    console.log("Tracking type:", trackingType);

    if (!trackingNumber || !trackingNumber.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter your AWB number."
      });
    }

    if (!API_KEY) {
      return res.status(500).json({
        success: false,
        message: "AfterShip API key is missing in .env."
      });
    }

    if (
      trackingType &&
      trackingType.toUpperCase() !== "AWB"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid tracking type."
      });
    }

    const result = await trackAWB(
      trackingNumber.trim()
    );

    console.log("Tracking details sent successfully.");

    return res.json(result);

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
        error.message ||
        "Unable to fetch tracking details."
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `SS Enterprises backend running on port ${PORT}`
  );
});
