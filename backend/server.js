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

const PORT = process.env.PORT || 5000;

const AFTERSHIP_URL =
  "https://api.aftership.com/tracking/2026-07";

const AFTERSHIP_HEADERS = {
  "as-api-key": process.env.AFTERSHIP_API_KEY,
  "Content-Type": "application/json"
};

// Check whether API key exists
function checkApiKey() {
  return (
    process.env.AFTERSHIP_API_KEY &&
    process.env.AFTERSHIP_API_KEY.trim().length > 0
  );
}

// Find an existing tracking record
async function findTracking(number) {
  const response = await axios.get(
    `${AFTERSHIP_URL}/trackings`,
    {
      headers: AFTERSHIP_HEADERS,
      params: {
        tracking_numbers: number,
        slug: "trackon"
      }
    }
  );

  const records = response.data?.data?.trackings || [];

  return records.find(
    item =>
      item.tracking_number?.toLowerCase() ===
      number.toLowerCase()
  ) || null;
}

// Get complete tracking details, including POD
async function getTrackingDetails(id) {
  const response = await axios.get(
    `${AFTERSHIP_URL}/trackings/${id}`,
    {
      headers: AFTERSHIP_HEADERS
    }
  );

  return response.data?.data;
}

// Home route
app.get("/", (req, res) => {
  res.send("SS Enterprises Tracking Server is Running!");
});

// Track parcel route
app.post("/api/tracking/track", async (req, res) => {
  try {
    const { trackingNumber } = req.body;

    if (!trackingNumber || !trackingNumber.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter your AWB or POD number."
      });
    }

    if (!checkApiKey()) {
      return res.status(500).json({
        success: false,
        message: "AfterShip API key is missing. Check backend/.env."
      });
    }

    const number = trackingNumber.trim();

    console.log("Tracking request:", number);

    // Step 1: Check if tracking already exists
    let tracking = await findTracking(number);

    // Step 2: Create tracking only if it does not exist
    if (!tracking) {
      console.log("New tracking. Creating record...");

      try {
        const createResponse = await axios.post(
          `${AFTERSHIP_URL}/trackings`,
          {
            tracking_number: number,
            slug: "trackon"
          },
          {
            headers: AFTERSHIP_HEADERS
          }
        );

        tracking =
          createResponse.data?.data?.tracking ||
          createResponse.data?.data;

      } catch (createError) {
        // If another request created it already, search again
        tracking = await findTracking(number);

        if (!tracking) {
          throw createError;
        }
      }
    } else {
      console.log("Existing tracking found.");
    }

    if (!tracking?.id) {
      return res.status(404).json({
        success: false,
        message: "Tracking record could not be found."
      });
    }

    // Step 3: Fetch complete tracking details
    const result = await getTrackingDetails(tracking.id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Tracking details are not available yet."
      });
    }

    // Step 4: Prepare shipment checkpoints
    const checkpoints = result.checkpoints || [];

    const events = checkpoints.map(checkpoint => {
      const dateTime = checkpoint.checkpoint_time
        ? new Date(checkpoint.checkpoint_time)
        : null;

      const location = [
        checkpoint.city,
        checkpoint.state,
        checkpoint.country_region_name
      ].filter(Boolean).join(", ");

      return {
        status:
          checkpoint.message ||
          checkpoint.tag ||
          "Shipment update",

        location: location || "Location unavailable",

        date: dateTime && !isNaN(dateTime)
          ? dateTime.toLocaleDateString("en-IN")
          : "",

        time: dateTime && !isNaN(dateTime)
          ? dateTime.toLocaleTimeString("en-IN")
          : ""
      };
    });

    const lastCheckpoint = checkpoints.length
      ? checkpoints[checkpoints.length - 1]
      : null;

    const currentLocation = lastCheckpoint
      ? [
          lastCheckpoint.city,
          lastCheckpoint.state,
          lastCheckpoint.country_region_name
        ].filter(Boolean).join(", ")
      : "Not updated yet";

    // Step 5: Get actual Proof of Delivery records
    const proofOfDelivery = (
      result.proof_of_delivery || []
    ).map(pod => ({
      type: pod.type,
      url: pod.url
    })).filter(pod => pod.url);

    console.log(
      "Proof of Delivery records found:",
      proofOfDelivery.length
    );

    // Step 6: Send details to React
    res.json({
      success: true,

      trackingNumber: result.tracking_number,

      carrier: result.slug,

      status:
        result.subtag_message ||
        result.tag ||
        "Information received",

      currentLocation,

      bookingDate: result.created_at || "",

      expectedDelivery:
        result.courier_estimated_delivery_date
          ?.estimated_delivery_date ||
        result.aftership_estimated_delivery_date
          ?.estimated_delivery_date ||
        "",

      events,

      // Actual Trackon POD image/document URLs
      proofOfDelivery
    });

    console.log("Tracking details sent successfully.");

  } catch (error) {
    const statusCode = error.response?.status || 500;

    const apiError = error.response?.data;

    console.error(
      "AfterShip Error:",
      apiError || error.message
    );

    let message =
      apiError?.meta?.message ||
      "Unable to retrieve tracking details. Please try again.";

    if (statusCode === 403) {
      message =
        "AfterShip access denied. Check API permissions and account access.";
    }

    if (statusCode === 401) {
      message =
        "Invalid AfterShip API key. Check your backend .env file.";
    }

    res.status(statusCode).json({
      success: false,
      message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(
    `SS Enterprises server running on port ${PORT}`
  );
});