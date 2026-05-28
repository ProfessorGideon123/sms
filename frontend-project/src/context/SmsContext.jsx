import { createContext, useCallback, useState } from "react";
import api from "../api";

const SmsContext = createContext(null);

const initialProduct = {
  productCode: "",
  productName: "",
  category: "",
  quantityInStock: "",
  unitPrice: "",
  supplierName: "",
  dateReceived: "",
};

const initialWarehouse = {
  warehouseCode: "",
  warehouseName: "",
  warehouseLocation: "",
};

const initialTransaction = {
  transactionDate: "",
  quantityMoved: "",
  transactionType: "STOCK_IN",
  productCode: "",
  warehouseCode: "",
};

export function SmsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [productForm, setProductForm] = useState(initialProduct);
  const [warehouseForm, setWarehouseForm] = useState(initialWarehouse);
  const [transactionForm, setTransactionForm] = useState(initialTransaction);
  const [editingTransactionId, setEditingTransactionId] = useState("");
  const [reportPeriod, setReportPeriod] = useState("daily");
  const [reportData, setReportData] = useState(null);
  const [availableStock, setAvailableStock] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [prodRes, whRes, txRes] = await Promise.all([
        api.get("/products"),
        api.get("/warehouses"),
        api.get("/transactions"),
      ]);
      setProducts(prodRes.data);
      setWarehouses(whRes.data);
      setTransactions(txRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  const submitProduct = async (event) => {
    event.preventDefault();
    try {
      await api.post("/products", {
        ...productForm,
        quantityInStock: Number(productForm.quantityInStock),
        unitPrice: Number(productForm.unitPrice),
      });
      setProductForm(initialProduct);
      setError("");
      await loadAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save product");
    }
  };

  const submitWarehouse = async (event) => {
    event.preventDefault();
    try {
      await api.post("/warehouses", warehouseForm);
      setWarehouseForm(initialWarehouse);
      setError("");
      await loadAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save warehouse");
    }
  };

  const submitTransaction = async (event) => {
    event.preventDefault();
    try {
      const payload = {
        ...transactionForm,
        quantityMoved: Number(transactionForm.quantityMoved),
      };

      if (editingTransactionId) {
        await api.put(`/transactions/${editingTransactionId}`, payload);
      } else {
        await api.post("/transactions", payload);
      }

      setTransactionForm(initialTransaction);
      setEditingTransactionId("");
      setError("");
      await loadAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save transaction");
    }
  };

  const startEditTransaction = (transaction) => {
    setEditingTransactionId(transaction._id);
    setTransactionForm({
      transactionDate: transaction.transactionDate
        ? transaction.transactionDate.slice(0, 10)
        : "",
      quantityMoved: String(transaction.quantityMoved),
      transactionType: transaction.transactionType,
      productCode: transaction.productCode,
      warehouseCode: transaction.warehouseCode,
    });
  };

  const cancelEditTransaction = () => {
    setEditingTransactionId("");
    setTransactionForm(initialTransaction);
  };

  const deleteTransaction = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      if (editingTransactionId === id) cancelEditTransaction();
      setError("");
      await loadAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete transaction");
    }
  };

  const loadReport = async () => {
    try {
      const [txRes, stockRes] = await Promise.all([
        api.get(`/reports/transactions?period=${reportPeriod}`),
        api.get("/reports/available-stock"),
      ]);
      setReportData(txRes.data);
      setAvailableStock(stockRes.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load report");
    }
  };

  const value = {
    products,
    warehouses,
    transactions,
    productForm,
    warehouseForm,
    transactionForm,
    editingTransactionId,
    reportPeriod,
    reportData,
    availableStock,
    error,
    loading,
    setProductForm,
    setWarehouseForm,
    setTransactionForm,
    setReportPeriod,
    loadAll,
    submitProduct,
    submitWarehouse,
    submitTransaction,
    startEditTransaction,
    cancelEditTransaction,
    deleteTransaction,
    loadReport,
  };

  return <SmsContext.Provider value={value}>{children}</SmsContext.Provider>;
}

export { SmsContext };
