const express = require("express");
const StockTransaction = require("../models/StockTransaction");
const Product = require("../models/Product");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  const transactions = await StockTransaction.find().sort({ transactionDate: -1 });
  res.json(transactions);
});

router.get("/:id", async (req, res) => {
  try {
    const transaction = await StockTransaction.findById(req.params.id);
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.json(transaction);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const transaction = await StockTransaction.create(req.body);

    const product = await Product.findOne({ productCode: req.body.productCode });
    if (product) {
      const qty = req.body.transactionType === "STOCK_IN"
        ? req.body.quantityMoved
        : -req.body.quantityMoved;
      await Product.findOneAndUpdate(
        { productCode: req.body.productCode },
        { $inc: { quantityInStock: qty } }
      );
    }

    res.status(201).json(transaction);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const old = await StockTransaction.findById(req.params.id);
    if (!old) return res.status(404).json({ message: "Transaction not found" });

    const oldQty = old.transactionType === "STOCK_IN" ? old.quantityMoved : -old.quantityMoved;
    await Product.findOneAndUpdate(
      { productCode: old.productCode },
      { $inc: { quantityInStock: -oldQty } }
    );

    const updated = await StockTransaction.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

    const newQty = req.body.transactionType === "STOCK_IN"
      ? req.body.quantityMoved
      : -req.body.quantityMoved;
    await Product.findOneAndUpdate(
      { productCode: req.body.productCode },
      { $inc: { quantityInStock: newQty } }
    );

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const transaction = await StockTransaction.findById(req.params.id);
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });

    const qty = transaction.transactionType === "STOCK_IN"
      ? -transaction.quantityMoved
      : transaction.quantityMoved;
    await Product.findOneAndUpdate(
      { productCode: transaction.productCode },
      { $inc: { quantityInStock: qty } }
    );

    await StockTransaction.findByIdAndDelete(req.params.id);
    res.json({ message: "Transaction deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
