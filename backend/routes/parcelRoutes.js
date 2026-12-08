
const express = require("express");
const Parcel = require("../models/Parcel");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// =====================================
// ADMIN-ONLY MIDDLEWARE
// =====================================

const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied. Admin permission required."
    });
  }

  next();
};

// =====================================
// CREATE NEW PARCEL BOOKING
// CUSTOMER AND ADMIN CAN BOOK
// =====================================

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

    if (
      requiredFields.some(
        field =>
          field === undefined ||
          field === null ||
          String(field).trim() === ""
      )
    ) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    const booking = await Parcel.create({
      bookingId: "SS" + Date.now(),

      customer: req.user._id,

      customerEmail: req.user.email
        .toLowerCase()
        .trim(),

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
      success: true,
      message: "Parcel booking saved successfully",
      booking
    });

  } catch (error) {
    console.error("Parcel booking error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to save parcel booking"
    });
  }
});

// =====================================
// CUSTOMER: GET OWN BOOKINGS
// SEARCH BY CUSTOMER ID OR EMAIL
// =====================================

router.get("/my-bookings", authMiddleware, async (req, res) => {
  try {
    const customerEmail = String(req.user.email)
      .toLowerCase()
      .trim();

    const bookings = await Parcel.find({
      $or: [
        {
          customer: req.user._id
        },
        {
          customerEmail: customerEmail
        }
      ]
    }).sort({
      bookingDate: -1
    });

    res.status(200).json({
      success: true,
      bookings
    });

  } catch (error) {
    console.error("My bookings error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch bookings"
    });
  }
});

// =====================================
// ADMIN: GET ALL CUSTOMER BOOKINGS
// =====================================

router.get("/all", authMiddleware, adminOnly, async (req, res) => {
  try {
    const bookings = await Parcel.find()
      .populate("customer", "fullName email mobile")
      .sort({
        bookingDate: -1
      });

    res.status(200).json({
      success: true,
      bookings
    });

  } catch (error) {
    console.error("All bookings error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch all bookings"
    });
  }
});

// =====================================
// ADMIN: UPDATE BOOKING DETAILS
// =====================================

router.patch("/:id", authMiddleware, adminOnly, async (req, res) => {
  try {
    const allowedFields = [
      "senderName",
      "senderMobile",
      "pickupAddress",
      "senderCity",
      "senderPin",
      "receiverName",
      "receiverMobile",
      "deliveryAddress",
      "destinationCity",
      "destinationPin",
      "parcelType",
      "weight",
      "length",
      "width",
      "height",
      "deliveryService",
      "description",
      "pickup",
      "instructions",
      "price",
      "status"
    ];

    const updates = {};

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid booking details provided"
      });
    }

    const booking = await Parcel.findByIdAndUpdate(
      req.params.id,
      {
        $set: updates
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    res.status(200).json({
      message: "Booking updated successfully",
      booking
    });

  } catch (error) {
    console.error("Update booking error:", error);

    res.status(400).json({
      message: error.message || "Unable to update booking"
    });
  }
});

// =====================================
// ADMIN: DELETE BOOKING
// =====================================

router.delete("/:id", authMiddleware, adminOnly, async (req, res) => {
  try {
    const booking = await Parcel.findByIdAndDelete(
      req.params.id
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    res.status(200).json({
      message: "Booking deleted successfully"
    });

  } catch (error) {
    console.error("Delete booking error:", error);

    res.status(500).json({
      message: "Unable to delete booking"
    });
  }
});

module.exports = router;
