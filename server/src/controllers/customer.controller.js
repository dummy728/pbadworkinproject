const CustomerModel = require("../model/customer.model");

const createCustomer = async (req, res) => {
  try {
    const { userId, fullName, phoneNumber, address } = req.body;

    if (!userId || !fullName || !phoneNumber) {
      return res.status(400).json({
        success: false,
        message: "userId, fullName, and phoneNumber are required",
      });
    }

    // Prevent duplicate customer profile for the same user
    const existingCustomer = await CustomerModel.findCustomerByUserId(userId);
    if (existingCustomer) {
      return res.status(409).json({
        success: false,
        message: "Customer profile already exists for this user",
      });
    }

    const newCustomer = await CustomerModel.createCustomer({
      userId,
      fullName,
      phoneNumber,
      address,
    });

    return res.status(201).json({
      success: true,
      message: "Customer created successfully",
      data: newCustomer,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create customer",
      error: error.message,
    });
  }
};

const getAllCustomers = async (req, res) => {
  try {
    const customers = await CustomerModel.getAllCustomers();

    return res.status(200).json({
      success: true,
      data: customers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch customers",
      error: error.message,
    });
  }
};

const getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;
    const customer = await CustomerModel.findCustomerById(id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: customer,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch customer",
      error: error.message,
    });
  }
};

const getCustomerByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const customer = await CustomerModel.findCustomerByUserId(userId);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer profile not found for this user",
      });
    }

    return res.status(200).json({
      success: true,
      data: customer,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch customer by userId",
      error: error.message,
    });
  }
};

const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, phoneNumber, address } = req.body;

    if (!fullName || !phoneNumber) {
      return res.status(400).json({
        success: false,
        message: "fullName and phoneNumber are required",
      });
    }

    const existingCustomer = await CustomerModel.findCustomerById(id);
    if (!existingCustomer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    const updatedCustomer = await CustomerModel.updateCustomer(id, {
      fullName,
      phoneNumber,
      address,
    });

    return res.status(200).json({
      success: true,
      message: "Customer updated successfully",
      data: updatedCustomer,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update customer",
      error: error.message,
    });
  }
};

module.exports = {
  createCustomer,
  getAllCustomers,
  getCustomerById,
  getCustomerByUserId,
  updateCustomer,
};
