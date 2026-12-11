const express = require("express");
const router = express.Router();
const staffController = require("../controllers/staff.controller");

router.post("/", staffController.createStaff);
router.get("/", staffController.getAllStaff);
router.get("/user/:userId", staffController.getStaffByUserId);
router.get("/:id", staffController.getStaffById);
router.put("/:id", staffController.updateStaff);

module.exports = router;
