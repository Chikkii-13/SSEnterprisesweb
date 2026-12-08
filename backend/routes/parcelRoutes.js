
const express = require("express");
const Parcel = require("../models/Parcel");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create a new parcel booking
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      senderName,
      senderMobile,
      pickupAddress,
      senderCity,
      senderPin,
      receiverName,
      receiverMobile,
      deliveryAddress,
      destinationCity,
      destinationPin,
      parcelType,
      weight,
      length,
      width,
      height,
      deliveryService,
      description,
      pickup,
      instructions
    } = req.body;

    const requiredFields = [
      senderName,
      senderMobile,
      pickupAddress,
      senderCity,
      senderPin,
      receiverName,
      receiverMobile,
      deliveryAddress,
      destinationCity,
      destinationPin,
      parcelType,
      weight,
      deliveryService,
      description,
      pickup
    ];

    if (requiredFields.some(field => field === undefined || field === null || String(field).trim() === "")) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    const booking = await Parcel.create({
      bookingId: "SS" + Date.now(),
      customer: req.user._id,
      customerEmail: req.user.email,
      senderName,
      senderMobile,
      pickupAddress,
      senderCity,
      senderPin,
      receiverName,
      receiverMobile,
      deliveryAddress,
      destinationCity,
      destinationPin,
      parcelType,
      weight,
      length: length || null,
      width: width || null,
      height: height || null,
      deliveryService,
      description,
      pickup,
      instructions: instructions || ""
    });

    res.status(201).json({
      message: "Parcel booking saved successfully",
      booking
    });
  } catch (error) {
    console.error("Parcel booking error:", error);

    res.status(500).json({
      message: "Unable to save parcel booking"
    });
  }
});

// Get bookings belonging to the logged-in customer
router.get("/my-bookings", authMiddleware, async (req, res) => {
  try {
    const bookings = await Parcel.find({
      customer: req.user._id
    }).sort({ bookingDate: -1 });

    res.status(200).json({ bookings });
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch bookings"
    });
  }
});

module.exports = router;
