
const mongoose = require("mongoose");

const parcelSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      required: true,
      unique: true
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    customerEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    senderName: {
      type: String,
      required: true,
      trim: true
    },

    senderMobile: {
      type: String,
      required: true
    },

    pickupAddress: {
      type: String,
      required: true
    },

    senderCity: {
      type: String,
      required: true
    },

    senderPin: {
      type: String,
      required: true
    },

    receiverName: {
      type: String,
      required: true
    },

    receiverMobile: {
      type: String,
      required: true
    },

    deliveryAddress: {
      type: String,
      required: true
    },

    destinationCity: {
      type: String,
      required: true
    },

    destinationPin: {
      type: String,
      required: true
    },

    // DOMESTIC OR INTERNATIONAL

    shipmentCategory: {
      type: String,
      enum: ["Domestic", "International"],
      default: "Domestic",
      required: true
    },

    destinationCountry: {
      type: String,
      default: "India",
      required: true
    },

    // AIR OR SURFACE

    transportMode: {
      type: String,
      enum: ["Air", "Surface"],
      default: "Surface",
      required: true
    },

    parcelType: {
      type: String,
      required: true
    },

    weight: {
      type: Number,
      required: true,
      min: 0.1
    },

    length: {
      type: Number,
      default: null
    },

    width: {
      type: Number,
      default: null
    },

    height: {
      type: Number,
      default: null
    },

    deliveryService: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    pickup: {
      type: String,
      enum: ["home", "dropoff"],
      required: true
    },

    instructions: {
      type: String,
      default: ""
    },

    price: {
      type: Number,
      default: 0
    },

    status: {
      type: String,
      enum: [
        "Booking Requested",
        "Confirmed",
        "Picked Up",
        "In Transit",
        "Out for Delivery",
        "Delivered",
        "Cancelled"
      ],
      default: "Booking Requested"
    },

    bookingDate: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Parcel", parcelSchema);
