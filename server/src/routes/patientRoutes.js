const express = require("express");
const { registerPatient, getPatient, getAllPatients, updatePatient, deletePatient } = require("../controllers/patientController");
const { protect } = require("../middlewares/authMiddleware");
const { roleMiddleware } = require("../middlewares/roleMiddleware");

const router = express.Router();

router.post("/register-patient", protect, roleMiddleware(["admin", "reception"]), registerPatient);
router.get("/", protect, roleMiddleware(["admin", "doctor", "reception"]), getAllPatients);
router.get("/:barcode", protect, roleMiddleware(["admin", "doctor", "reception"]), getPatient);
router.put("/:id", protect, roleMiddleware(["admin", "reception"]), updatePatient);
router.delete("/:id", protect, roleMiddleware(["admin", "reception"]), deletePatient);

module.exports = router;