const express = require("express");
const router = express.Router();
const customerController = require("../controllers/customer.controller");

router.post("/", customerController.createCustomer);
router.get("/", customerController.getAllCustomers);
router.get("/user/:userId", customerController.getCustomerByUserId);
router.get("/:id", customerController.getCustomerById);
router.put("/:id", customerController.updateCustomer);

module.exports = router;
