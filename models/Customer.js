const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { body, validationResult } = require("express-validator");
const Customer = require("../models/Customer");

const JWT_SECRET = process.env.JWT_SECRET || "secret123";

// Register
router.post(
  "/register",
  [body("name").notEmpty(), body("email").isEmail(), body("password").isLength({ min: 6 })],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });

    const { name, email, password } = req.body;
    try {
      const existing = await Customer.findOne({ email });
      if (existing) return res.status(400).json({ message: "Customer already exists" });

      const hashed = await bcrypt.hash(password, 10);
      const customer = new Customer({ name, email, password: hashed });
      await customer.save();

      res.status(201).json({ message: "Registration successful", customer });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// Login
router.post(
  "/login",
  [body("email").isEmail(), body("password").exists()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });

    const { email, password } = req.body;
    try {
      const customer = await Customer.findOne({ email });
      if (!customer) return res.status(400).json({ message: "Invalid email or password" });

      const isMatch = await bcrypt.compare(password, customer.password);
      if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

      const token = jwt.sign({ id: customer._id, name: customer.name, email: customer.email }, JWT_SECRET, { expiresIn: "8h" });

      res.json({ token, customer: { id: customer._id, name: customer.name, email: customer.email } });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;