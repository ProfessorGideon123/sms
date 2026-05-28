const express = require("express");
const StockTransaction = require("../models/StockTransaction");
const Product = require("../models/Product");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(requireAuth);

function getDateRange(period) {
  const now = new Date();
  let start, end;
  const y = now.getFullYear();
  const m = now.getMonth();
  const d = now.getDate();

  switch (period) {
    case "daily":
      start = new Date(y, m, d, 0, 0, 0, 0);
      end = new Date(y, m, d, 23, 59, 59, 999);
      break;
    case "weekly": {
      const dayOfWeek = now.getDay();
      const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
      start = new Date(y, m, diff, 0, 0, 0, 0);
      end = new Date(y, m, diff + 6, 23, 59, 59, 999);
      break;
    }
    case "monthly":
      start = new Date(y, m, 1, 0, 0, 0, 0);
      end = new Date(y, m + 1, 0, 23, 59, 59, 999);
      break;
    default:
      start = new Date(0);
      end = new Date();
  }
  return { start, end };
}

router.get("/transactions", async (req, res) => {
  try {
    const { period } = req.query;
    if (!period || !["daily", "weekly", "monthly"].includes(period)) {
      return res.status(400).json({ message: "period must be daily, weekly, or monthly" });
    }

    const { start, end } = getDateRange(period);

    const transactions = await StockTransaction.find({
      transactionDate: { $gte: start, $lte: end },
    }).sort({ transactionDate: -1 });

    const stockIn = transactions.filter((t) => t.transactionType === "STOCK_IN");
    const stockOut = transactions.filter((t) => t.transactionType === "STOCK_OUT");

    res.json({
      period,
      start,
      end,
      totalStockIn: stockIn.reduce((sum, t) => sum + t.quantityMoved, 0),
      totalStockOut: stockOut.reduce((sum, t) => sum + t.quantityMoved, 0),
      stockInCount: stockIn.length,
      stockOutCount: stockOut.length,
      transactions,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/available-stock", async (req, res) => {
  try {
    const products = await Product.find().sort({ productName: 1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
