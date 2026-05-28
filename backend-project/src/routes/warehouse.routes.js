const express = require("express");
const Warehouse = require("../models/Warehouse");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  const warehouses = await Warehouse.find().sort({ warehouseCode: 1 });
  res.json(warehouses);
});

router.post("/", async (req, res) => {
  try {
    const warehouse = await Warehouse.create(req.body);
    res.status(201).json(warehouse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
