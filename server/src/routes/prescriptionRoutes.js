const express = require("express");
const { 
  createPrescription, 
  getAllPrescriptions,
  getPrescription,
  getPrescriptionsByPatient,
  getPrescriptionsByDoctor
} = require("../controllers/prescriptionController");
const { protect } = require("../middlewares/authMiddleware");
const { roleMiddleware } = require("../middlewares/roleMiddleware");

const router = express.Router();

router.post("/create-prescription", protect, roleMiddleware(["admin", "doctor"]), createPrescription);
router.get("/", protect, roleMiddleware(["admin", "doctor", "reception"]), getAllPrescriptions);
router.get("/:id", protect, roleMiddleware(["admin", "doctor", "reception"]), getPrescription);
router.get("/patient/:patientId", protect, roleMiddleware(["admin", "doctor", "reception"]), getPrescriptionsByPatient);
router.get("/doctor/:doctorId", protect, roleMiddleware(["admin", "doctor", "reception"]), getPrescriptionsByDoctor);

module.exports = router;