const express = require("express");
const Salary = require("../models/Salary");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(requireAuth);

router.get("/monthly-payroll", async (req, res) => {
  const { month } = req.query;
  if (!month) {
    return res.status(400).json({ message: "month query is required, e.g. 2026-03" });
  }

  const salaries = await Salary.find({ month })
    .populate({
      path: "employee",
      populate: { path: "department" },
    })
    .sort({ createdAt: -1 });

  const report = salaries.map((item) => ({
    firstName: item.employee.firstName,
    lastName: item.employee.lastName,
    position: item.employee.position,
    department: item.employee.department.departmentName,
    netSalary: item.netSalary,
  }));

  return res.json(report);
});

module.exports = router;
