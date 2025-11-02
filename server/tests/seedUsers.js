const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../src/models/User");

const seedUsers = async () => {
  try {
    await mongoose.connect("mongodb+srv://snk:572486@test.qldze4j.mongodb.net/?retryWrites=true&w=majority&appName=test");

    console.log("Connected to MongoDB");

    // Clear existing users
    await User.deleteMany({});
    console.log("Cleared existing users");

    // Create test users
    const users = [
      {
        username: "admin",
        password: "admin123",
        role: "admin"
      },
      {
        username: "doctor1",
        password: "doctor123",
        role: "doctor"
      },
      {
        username: "doctor2",
        password: "doctor123",
        role: "doctor"
      },
      {
        username: "reception1",
        password: "reception123",
        role: "reception"
      },
      {
        username: "reception2",
        password: "reception123",
        role: "reception"
      }
    ];

    for (const userData of users) {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user = new User({
        username: userData.username,
        password: hashedPassword,
        role: userData.role
      });
      await user.save();
      console.log(`Created user: ${userData.username} (${userData.role})`);
    }

    console.log("All users created successfully!");
    mongoose.disconnect();
  } catch (error) {
    console.error("Error seeding users:", error);
    mongoose.disconnect();
  }
};

seedUsers();
