const Department = require("../models/Department");

const defaultDepartments = [
  {
    departmentCode: "CW",
    departmentName: "Carwash",
    grossSalary: 300000,
    totalDeduction: 20000,
  },
  {
    departmentCode: "ST",
    departmentName: "Stock",
    grossSalary: 200000,
    totalDeduction: 5000,
  },
  {
    departmentCode: "MC",
    departmentName: "Mechanic",
    grossSalary: 450000,
    totalDeduction: 40000,
  },
  {
    departmentCode: "ADMS",
    departmentName: "Administration Staff",
    grossSalary: 600000,
    totalDeduction: 70000,
  },
];

async function seedDefaultDepartments() {
  for (const item of defaultDepartments) {
    await Department.updateOne(
      { departmentCode: item.departmentCode },
      { $setOnInsert: item },
      { upsert: true }
    );
  }
}

module.exports = { seedDefaultDepartments };
