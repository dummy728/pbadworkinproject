
const express = require("express");
const router = express.Router();

const rentalController = require("../controllers/rental.controller");
const { authenticateToken } = require('../middleware/authMiddleWare');

// Submit a new rental request
router.post(
    "/",
    authenticateToken,
    rentalController.createRental
);

// Get rentals belonging to the logged-in user
router.get(
    "/my",
    authenticateToken,
    rentalController.getMyRentals
);

// Get all rental requests
// IMPORTANT: Add admin authorization middleware here
router.get(
    "/",
    authenticateToken,
    rentalController.getAllRentals
);

// Get a single rental
router.get(
    "/:id",
    authenticateToken,
    rentalController.getSingleRental
);

// Update rental
// IMPORTANT: Add admin authorization middleware here
router.put(
    "/:id",
    authenticateToken,
    rentalController.updateRental
);

// Delete rental
// IMPORTANT: Add admin authorization middleware here
router.delete(
    "/:id",
    authenticateToken,
    rentalController.removeRental
);

module.exports = router;
