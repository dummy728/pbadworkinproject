const StaffModel = require("../model/staff.model");

const createStaff = async (req, res) => {
  try {
    const { userId, fullName, phoneNumber, address, position } = req.body;

    if (!userId || !fullName) {
      return res.status(400).json({
        success: false,
        message: "userId and fullName are required",
      });
    }

    // Prevent duplicate staff profile for the same user
    const existingStaff = await StaffModel.findStaffByUserId(userId);
    if (existingStaff) {
      return res.status(409).json({
        success: false,
        message: "Staff profile already exists for this user",
      });
    }

    const newStaff = await StaffModel.createStaff({
      userId,
      fullName,
      phoneNumber,
      address,
      position,
    });

    return res.status(201).json({
      success: true,
      message: "Staff created successfully",
      data: newStaff,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create staff",
      error: error.message,
    });
  }
};

const getAllStaff = async (req, res) => {
  try {
    const staffList = await StaffModel.getAllStaff();

    return res.status(200).json({
      success: true,
      data: staffList,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch staff list",
      error: error.message,
    });
  }
};

const getStaffById = async (req, res) => {
  try {
    const { id } = req.params;
    const staff = await StaffModel.findStaffById(id);

    if (!staff) {
      return res.status(404).json({
        success: false,
        message: "Staff not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: staff,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch staff",
      error: error.message,
    });
  }
};

const getStaffByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const staff = await StaffModel.findStaffByUserId(userId);

    if (!staff) {
      return res.status(404).json({
        success: false,
        message: "Staff profile not found for this user",
      });
    }

    return res.status(200).json({
      success: true,
      data: staff,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch staff by userId",
      error: error.message,
    });
  }
};

const updateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, phoneNumber, address, position } = req.body;

    if (!fullName) {
      return res.status(400).json({
        success: false,
        message: "fullName is required",
      });
    }

    const existingStaff = await StaffModel.findStaffById(id);
    if (!existingStaff) {
      return res.status(404).json({
        success: false,
        message: "Staff not found",
      });
    }

    const updatedStaff = await StaffModel.updateStaff(id, {
      fullName,
      phoneNumber,
      address,
      position,
    });

    return res.status(200).json({
      success: true,
      message: "Staff updated successfully",
      data: updatedStaff,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update staff",
      error: error.message,
    });
  }
};

module.exports = {
  createStaff,
  getAllStaff,
  getStaffById,
  getStaffByUserId,
  updateStaff,
};
