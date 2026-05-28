const mongoose = require("mongoose");

const stockTransactionSchema = new mongoose.Schema(
  {
    transactionDate: { type: Date, required: true },
    quantityMoved: { type: Number, required: true, min: 0 },
    transactionType: {
      type: String,
      required: true,
      enum: ["STOCK_IN", "STOCK_OUT"],
    },
    productCode: {
      type: String,
      required: true,
      trim: true,
    },
    warehouseCode: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

stockTransactionSchema.index({ transactionDate: -1 });
stockTransactionSchema.index({ productCode: 1 });
stockTransactionSchema.index({ warehouseCode: 1 });

module.exports = mongoose.model("StockTransaction", stockTransactionSchema);
