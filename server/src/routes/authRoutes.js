const express = require("express");
const { login, resetAdminPassword } = require("../controllers/authController");

const router = express.Router();

router.post("/login", login);
router.post("/reset-admin", resetAdminPassword); // Temporary route - REMOVE IN PRODUCTION

module.exports = router;