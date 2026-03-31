const express = require("express");
const Employee = require("../models/Employee");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  const employees = await Employee.find().populate("department").sort({ createdAt: -1 });
  res.json(employees);
});

router.post("/", async (req, res) => {
  try {
    const employee = await Employee.create(req.body);
    const populated = await employee.populate("department");
    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
