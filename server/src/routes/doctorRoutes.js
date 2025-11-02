const express = require("express");
const controller = require("../controllers/doctorController");
const { protect } = require("../middlewares/authMiddleware");
const { roleMiddleware } = require("../middlewares/roleMiddleware");

const router = express.Router();

router.post("/create-doctor", protect, roleMiddleware(["admin", "reception"]), controller.createDoctor);
router.get("/", protect, roleMiddleware(["admin", "reception"]), controller.getDoctors);
router.get("/:id", protect, roleMiddleware(["admin", "reception"]), controller.getDoctor);
router.put("/update-doctor/:id", protect, roleMiddleware(["admin", "reception"]), controller.updateDoctor);
router.delete("/delete-doctor/:id", protect, roleMiddleware(["admin", "reception"]), controller.deleteDoctor);

module.exports = router;