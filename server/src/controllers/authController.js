const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// Login user and generate JWT token
exports.login = async (req, res) => {
  const { username, password } = req.body;

  try {
 // console.log("Login attempt - Username:", username, "Password:", password);
    
    const user = await User.findOne({ username });
// console.log("User found in DB:", user ? "Yes" : "No");
    
    if (!user) {
      console.log("User not found in database");
      return res.status(404).json({ error: "Invalid username or password" });
    }

// console.log("Stored password hash:", user.password);
    
    const isMatch = await bcrypt.compare(password, user.password);
// console.log("Password match:", isMatch);

    if (!isMatch) {
      console.log("Password comparison failed");
      return res.status(401).json({ error: "Invalid username or password" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Reset admin password (for development/testing only)
exports.resetAdminPassword = async (req, res) => {
  try {
    const { newPassword } = req.body;
    
    if (!newPassword) {
      return res.status(400).json({ error: "New password is required" });
    }

    const admin = await User.findOne({ username: "admin" });
    if (!admin) {
      return res.status(404).json({ error: "Admin user not found" });
    }

    admin.password = newPassword; // Will be hashed by pre-save middleware
    await admin.save();

    res.status(200).json({ message: "Admin password reset successfully" });
  } catch (err) {
    console.error("Error resetting admin password:", err);
    res.status(500).json({ error: "Server error" });
  }
};
