import { useEffect } from "react";
import { Pencil, Trash2, X } from "lucide-react";
import { useSms } from "../context/useSms";

function TransactionsPage() {
  const {
    transactions,
    products,
    warehouses,
    transactionForm,
    setTransactionForm,
    editingTransactionId,
    submitTransaction,
    startEditTransaction,
    cancelEditTransaction,
    deleteTransaction,
    loadAll,
    error,
    loading,
  } = useSms();

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="fade-in">
        <h2 className="text-xl font-semibold text-slate-800">Stock Transactions</h2>
        <p className="text-sm text-slate-500">
          Record stock movements (Insert, Update, Delete)
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 slide-up">
          {error}
        </div>
      )}

      <div className="card slide-up delay-1">
        <div className="row-between mb-3">
          <h3 className="text-base font-semibold text-slate-700">
            {editingTransactionId ? "Edit Transaction" : "New Transaction"}
          </h3>
          {editingTransactionId && (
            <button type="button" className="ghost small-btn inline-flex items-center gap-1 slide-up" onClick={cancelEditTransaction}>
              <X className="h-3 w-3" />
              Cancel
            </button>
          )}
        </div>
        <form className="form" onSubmit={submitTransaction}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <input
              type="date"
              placeholder="Transaction Date"
              value={transactionForm.transactionDate}
              onChange={(e) =>
                setTransactionForm({ ...transactionForm, transactionDate: e.target.value })
              }
              required
            />
            <input
              type="number"
              placeholder="Quantity Moved"
              min="1"
              value={transactionForm.quantityMoved}
              onChange={(e) =>
                setTransactionForm({ ...transactionForm, quantityMoved: e.target.value })
              }
              required
            />
            <select
              value={transactionForm.transactionType}
              onChange={(e) =>
                setTransactionForm({ ...transactionForm, transactionType: e.target.value })
              }
              required
            >
              <option value="STOCK_IN">Stock In</option>
              <option value="STOCK_OUT">Stock Out</option>
            </select>
            <select
              value={transactionForm.productCode}
              onChange={(e) =>
                setTransactionForm({ ...transactionForm, productCode: e.target.value })
              }
              required
            >
              <option value="">Select Product</option>
              {products.map((p) => (
                <option key={p._id} value={p.productCode}>
                  {p.productCode} - {p.productName}
                </option>
              ))}
            </select>
            <select
              value={transactionForm.warehouseCode}
              onChange={(e) =>
                setTransactionForm({ ...transactionForm, warehouseCode: e.target.value })
              }
              required
            >
              <option value="">Select Warehouse</option>
              {warehouses.map((w) => (
                <option key={w._id} value={w.warehouseCode}>
                  {w.warehouseCode} - {w.warehouseName}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="sm:w-auto slide-up delay-2">
            {editingTransactionId ? "Update Transaction" : "Add Transaction"}
          </button>
        </form>
      </div>

      <div className="card slide-up delay-2">
        <h3 className="text-base font-semibold text-slate-700 mb-3">All Transactions</h3>
        {transactions.length === 0 ? (
          <p className="text-sm text-slate-400">No transactions recorded yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Product</th>
                  <th>Warehouse</th>
                  <th>Type</th>
                  <th>Qty</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx._id}>
                    <td>{new Date(tx.transactionDate).toLocaleDateString()}</td>
                    <td>{tx.productCode}</td>
                    <td>{tx.warehouseCode}</td>
                    <td>
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                          tx.transactionType === "STOCK_IN"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-rose-100 text-rose-700"
                        }`}
                      >
                        {tx.transactionType === "STOCK_IN" ? "IN" : "OUT"}
                      </span>
                    </td>
                    <td>{tx.quantityMoved}</td>
                    <td>
                      <div className="inline-flex gap-1">
                        <button
                          type="button"
                          className="small-btn ghost slide-up"
                          title="Edit"
                          onClick={() => startEditTransaction(tx)}
                        >
                          <Pencil className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          className="small-btn danger-btn slide-up"
                          title="Delete"
                          onClick={() => {
                            if (window.confirm("Delete this transaction?")) {
                              deleteTransaction(tx._id);
                            }
                          }}
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default TransactionsPage;