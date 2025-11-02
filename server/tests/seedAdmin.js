const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../src/models/User"); // Adjust the path to your User model

const seedAdmin = async () => {
  try {
    await mongoose.connect("mongodb+srv://snk:572486@test.qldze4j.mongodb.net/?retryWrites=true&w=majority&appName=test");

    // Delete existing admin user if it exists
    await User.deleteOne({ username: "admin" });
    console.log("Existing admin user deleted (if any)");

    // Use async bcrypt.hash instead of hashSync
    const hashedPassword = await bcrypt.hash("admin123", 10);
    console.log("New password hash:", hashedPassword);

    const admin = new User({
      username: "admin",
      password: hashedPassword,
      role: "admin",
    });

    await admin.save();
    console.log("Admin user created!");
    mongoose.disconnect();
  } catch (error) {
    console.error("Error seeding admin user:", error);
    mongoose.disconnect();
  }
};

seedAdmin();