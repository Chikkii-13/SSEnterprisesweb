
const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const generateToken = user => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin permission required."
    });
  }

  next();
};

// CUSTOMER REGISTRATION
router.post("/register", async (req, res) => {
  try {
    const {
      fullName,
      email,
      mobile,
      emergencyContact,
      password,
      confirmPassword
    } = req.body;

    if (
      !fullName ||
      !email ||
      !mobile ||
      !emergencyContact ||
      !password ||
      !confirmPassword
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields."
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    if (!/^\d{10}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        message: "Mobile number must contain 10 digits."
      });
    }

    if (!/^\d{10}$/.test(emergencyContact)) {
      return res.status(400).json({
        success: false,
        message: "Emergency contact must contain 10 digits."
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 6 characters."
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match."
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: existingUser.isActive
          ? "This email is already registered."
          : "This account is deactivated. Please contact the administrator."
      });
    }

    const user = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      mobile,
      emergencyContact,
      password,
      role: "customer",
      isActive: true
    });

    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: "Registration successful!",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        mobile: user.mobile,
        emergencyContact: user.emergencyContact,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Registration error:", error);

    res.status(500).json({
      success: false,
      message: "Registration failed. Please try again."
    });
  }
});

// CUSTOMER LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password, or account deactivated."
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const token = generateToken(user);

    res.json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        mobile: user.mobile,
        emergencyContact: user.emergencyContact,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Login failed. Please try again."
    });
  }
});

// ADMIN: GET ALL REGISTERED CUSTOMERS
router.get(
  "/customers",
  authMiddleware,
  adminOnly,
  async (req, res) => {
    try {
      const customers = await User.find({
        role: "customer",
        isActive: true
      })
        .select("-password")
        .sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        customers
      });

    } catch (error) {
      console.error("Customer fetch error:", error);

      res.status(500).json({
        success: false,
        message: "Unable to fetch customers."
      });
    }
  }
);

// ADMIN: DEACTIVATE CUSTOMER ACCOUNT
router.delete(
  "/customers/:id",
  authMiddleware,
  adminOnly,
  async (req, res) => {
    try {
      const customer = await User.findOne({
        _id: req.params.id,
        role: "customer"
      });

      if (!customer) {
        return res.status(404).json({
          success: false,
          message: "Customer not found."
        });
      }

      customer.isActive = false;
      await customer.save();

      res.status(200).json({
        success: true,
        message: "Customer account deactivated successfully."
      });

    } catch (error) {
      console.error("Customer deletion error:", error);

      res.status(500).json({
        success: false,
        message: "Unable to deactivate customer."
      });
    }
  }
);

module.exports = router;
