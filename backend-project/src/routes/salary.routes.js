const express = require("express");
const Salary = require("../models/Salary");
const Employee = require("../models/Employee");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  const salaries = await Salary.find()
    .populate({
      path: "employee",
      populate: { path: "department" },
    })
    .sort({ month: -1, createdAt: -1 });
  res.json(salaries);
});

router.post("/", async (req, res) => {
  try {
    const { employee, month } = req.body;
    const emp = await Employee.findById(employee).populate("department");
    if (!emp) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const grossSalary = Number(req.body.grossSalary ?? emp.department.grossSalary);
    const totalDeduction = Number(req.body.totalDeduction ?? emp.department.totalDeduction);
    const netSalary = grossSalary - totalDeduction;

    const created = await Salary.create({
      employee,
      month,
      grossSalary,
      totalDeduction,
      netSalary,
    });

    const populated = await created.populate({
      path: "employee",
      populate: { path: "department" },
    });

    return res.status(201).json(populated);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const existing = await Salary.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Salary record not found" });
    }

    const employeeId = req.body.employee || existing.employee;
    const month = req.body.month || existing.month;
    const emp = await Employee.findById(employeeId).populate("department");
    if (!emp) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const grossSalary = Number(req.body.grossSalary ?? emp.department.grossSalary);
    const totalDeduction = Number(req.body.totalDeduction ?? emp.department.totalDeduction);
    const netSalary = grossSalary - totalDeduction;

    const updated = await Salary.findByIdAndUpdate(
      req.params.id,
      {
        employee: employeeId,
        month,
        grossSalary,
        totalDeduction,
        netSalary,
      },
      { new: true, runValidators: true }
    ).populate({
      path: "employee",
      populate: { path: "department" },
    });

    return res.json(updated);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Salary.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Salary record not found" });
    }

    return res.json({ message: "Salary record deleted" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

module.exports = router;
