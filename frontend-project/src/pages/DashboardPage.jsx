import { useEffect } from "react";
import { Package, Warehouse, ArrowLeftRight, AlertTriangle } from "lucide-react";
import { useSms } from "../context/useSms";

function DashboardPage() {
  const { products, warehouses, transactions, error, loadAll, loading } = useSms();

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

  const stockIn = transactions.filter((t) => t.transactionType === "STOCK_IN");
  const stockOut = transactions.filter((t) => t.transactionType === "STOCK_OUT");
  const totalStockValue = products.reduce((sum, p) => sum + p.quantityInStock * p.unitPrice, 0);

  const cards = [
    {
      label: "Products",
      value: products.length,
      icon: Package,
      color: "text-emerald-600 bg-emerald-100",
    },
    {
      label: "Warehouses",
      value: warehouses.length,
      icon: Warehouse,
      color: "text-blue-600 bg-blue-100",
    },
    {
      label: "Stock In",
      value: stockIn.reduce((s, t) => s + t.quantityMoved, 0),
      icon: ArrowLeftRight,
      color: "text-cyan-600 bg-cyan-100",
    },
    {
      label: "Stock Out",
      value: stockOut.reduce((s, t) => s + t.quantityMoved, 0),
      icon: AlertTriangle,
      color: "text-amber-600 bg-amber-100",
    },
  ];

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 slide-up">
          {error}
        </div>
      )}

      <div className="fade-in">
        <h2 className="text-xl font-semibold text-slate-800">Dashboard</h2>
        <p className="text-sm text-slate-500">Overview of StockHub stock management</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className={`card flex items-center gap-4 slide-up delay-${i + 1}`}>
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}>
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-2xl font-bold text-slate-800">{card.value}</p>
                <p className="text-xs text-slate-500">{card.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card fade-in delay-1">
        <h3 className="text-base font-semibold text-slate-700 mb-1">Stock Value Overview</h3>
        <p className="text-sm text-slate-500 mb-3">Total inventory value across all products</p>
        <p className="text-3xl font-bold text-sky-600">
          {totalStockValue.toLocaleString()} RWF
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card slide-up delay-1">
          <h3 className="text-base font-semibold text-slate-700 mb-3">Recent Transactions</h3>
          {transactions.length === 0 ? (
            <p className="text-sm text-slate-400">No transactions yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Product</th>
                    <th>Type</th>
                    <th>Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.slice(0, 5).map((tx) => (
                    <tr key={tx._id}>
                      <td>{new Date(tx.transactionDate).toLocaleDateString()}</td>
                      <td>{tx.productCode}</td>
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card slide-up delay-2">
          <h3 className="text-base font-semibold text-slate-700 mb-3">Low Stock Products</h3>
          {products.filter((p) => p.quantityInStock <= 10).length === 0 ? (
            <p className="text-sm text-slate-400">All products have sufficient stock.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Name</th>
                    <th>Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {products
                    .filter((p) => p.quantityInStock <= 10)
                    .map((p) => (
                      <tr key={p._id}>
                        <td>{p.productCode}</td>
                        <td>{p.productName}</td>
                        <td className="text-rose-600 font-semibold">{p.quantityInStock}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
