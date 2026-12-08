
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");

const createAdmin = async () => {
  try {
    const {
      ADMIN_NAME,
      ADMIN_EMAIL,
      ADMIN_MOBILE,
      ADMIN_EMERGENCY,
      ADMIN_PASSWORD
    } = process.env;

    if (
      !ADMIN_NAME ||
      !ADMIN_EMAIL ||
      !ADMIN_MOBILE ||
      !ADMIN_EMERGENCY ||
      !ADMIN_PASSWORD
    ) {
      throw new Error("Please add all ADMIN details to your .env file.");
    }

    if (ADMIN_PASSWORD.length < 8) {
      throw new Error("Admin password must contain at least 8 characters.");
    }

    await connectDB();

    const email = ADMIN_EMAIL.trim().toLowerCase();

    let admin = await User.findOne({ email });

    if (admin) {
      admin.fullName = ADMIN_NAME;
      admin.mobile = ADMIN_MOBILE;
      admin.emergencyContact = ADMIN_EMERGENCY;
      admin.password = ADMIN_PASSWORD;
      admin.role = "admin";

      await admin.save();

      console.log("Existing account updated to Admin successfully!");
    } else {
      admin = await User.create({
        fullName: ADMIN_NAME,
        email,
        mobile: ADMIN_MOBILE,
        emergencyContact: ADMIN_EMERGENCY,
        password: ADMIN_PASSWORD,
        role: "admin"
      });

      console.log("Admin account created successfully!");
    }

    console.log("Admin email:", admin.email);
    console.log("Admin role:", admin.role);

  } catch (error) {
    console.error("Admin setup failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
