
const Rental = require("../model/rental.model");

/**
 * Create a new rental request
 * POST /api/rentals
 */
const createRental = async (req, res) => {
  try {
    const { vehicleId, rentDate, returnDate } = req.body;

    if (!vehicleId || !rentDate) {
      return res.status(400).json({
        success: false,
        message: "Vehicle ID and rent date are required",
      });
    }

    // User ID comes from authenticated JWT
    const rental = await Rental.createNewRental({
      userId: req.user.id,
      vehicleId,
      rentDate,
      returnDate,
    });

    return res.status(201).json({
      success: true,
      message: "Rental request submitted successfully",
      data: rental,
    });

  } catch (error) {
    console.error("Create rental error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create rental request",
    });
  }
};


/**
 * Retrieve all rentals
 * GET /api/rentals
 */
const getAllRentals = async (req, res) => {
  try {
    const rentals = await Rental.viewAllRentals();

    return res.status(200).json({
      success: true,
      data: rentals,
    });

  } catch (error) {
    console.error("Get all rentals error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve rentals",
    });
  }
};


/**
 * Retrieve current user's rentals
 * GET /api/rentals/my
 */
const getMyRentals = async (req, res) => {
  try {
    const userId = req.user.id;

    const rentals = await Rental.viewMyRentals(userId);

    return res.status(200).json({
      success: true,
      data: rentals,
    });

  } catch (error) {
    console.error("Get my rentals error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve your rentals",
    });
  }
};


/**
 * Retrieve a single rental
 * GET /api/rentals/:id
 */
const getSingleRental = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid rental ID",
      });
    }

    const rental = await Rental.viewSingleRental(id);

    if (!rental) {
      return res.status(404).json({
        success: false,
        message: "Rental not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: rental,
    });

  } catch (error) {
    console.error("Get single rental error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve rental",
    });
  }
};


/**
 * Update an existing rental
 * PUT /api/rentals/:id
 */
const updateRental = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid rental ID",
      });
    }

    const { rentDate, returnDate, status } = req.body;

    if (!rentDate || !status) {
      return res.status(400).json({
        success: false,
        message: "Rent date and status are required",
      });
    }

    const rental = await Rental.editRental(id, {
      rentDate,
      returnDate,
      status,
    });

    if (!rental) {
      return res.status(404).json({
        success: false,
        message: "Rental not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Rental updated successfully",
      data: rental,
    });

  } catch (error) {
    console.error("Update rental error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update rental",
    });
  }
};


/**
 * Delete a rental
 * DELETE /api/rentals/:id
 */
const removeRental = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid rental ID",
      });
    }

    const deleted = await Rental.deleteRental(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Rental not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Rental deleted successfully",
    });

  } catch (error) {
    console.error("Delete rental error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete rental",
    });
  }
};


module.exports = {
  createRental,
  getAllRentals,
  getMyRentals,
  getSingleRental,
  updateRental,
  removeRental,
};
