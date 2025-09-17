const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Customer = require("../models/Customer");
const { body, validationResult } = require("express-validator");

// Get all customers
router.get("/", auth, async (req, res) => {
  const customers = await Customer.find().sort({ createdAt: -1 });
  res.json(customers);
});

// Add customer
router.post("/", auth, [body("name").notEmpty(), body("email").isEmail()], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const customer = new Customer(req.body);
  await customer.save();
  res.json(customer);
});

// Update
router.put("/:id", auth, async (req, res) => {
  const updated = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: "Customer not found" });
  res.json(updated);
});

// Delete
router.delete("/:id", auth, async (req, res) => {
  const removed = await Customer.findByIdAndDelete(req.params.id);
  if (!removed) return res.status(404).json({ message: "Customer not found" });
  res.json({ message: "Customer removed" });
});

module.exports = router;