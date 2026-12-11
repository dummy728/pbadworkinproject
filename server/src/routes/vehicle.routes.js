const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicle.controller');
const { authenticateToken } = require('../middleware/authMiddleWare');
const upload = require('../middleware/uploadFile');

// POST - tambah kendaraan baru
router.post('/', upload.single('image'), vehicleController.createVehicle);


router.get("/all", authenticateToken, vehicleController.viewAllVehicles);
router.get("/single/:id", vehicleController.viewSingleVehicle);
router.put("/edit/:id", upload.single('image'), vehicleController.editVehicle);
router.delete("/delete/:id", vehicleController.deleteVehicle);

module.exports = router;