const express = require("express");
const Department = require("../models/Department");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  const departments = await Department.find().sort({ departmentCode: 1 });
  res.json(departments);
});

router.post("/", async (req, res) => {
  try {
    const department = await Department.create(req.body);
    res.status(201).json(department);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
