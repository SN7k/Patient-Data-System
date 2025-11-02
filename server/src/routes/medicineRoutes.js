const express = require("express");
const controller = require("../controllers/medicineController");
const { protect } = require("../middlewares/authMiddleware");
const { roleMiddleware } = require("../middlewares/roleMiddleware");

const router = express.Router();

router.post("/create-medicine", protect, roleMiddleware(["admin" , "reception"]), controller.createMedicine);
router.get("/", protect, roleMiddleware(["admin", "reception"]), controller.getMedicines);
router.get("/:id", protect, roleMiddleware(["admin", "reception"]), controller.getMedicine);
router.put("/update-medicine/:id", protect, roleMiddleware(["admin", "reception"]), controller.updateMedicine);
router.delete("/delete-medicine/:id", protect, roleMiddleware(["admin", "reception"]), controller.deleteMedicine);


module.exports = router;