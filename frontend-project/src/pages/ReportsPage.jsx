import { useEffect } from "react";
import { FileText, Download } from "lucide-react";
import { useSms } from "../context/useSms";

function ReportsPage() {
  const {
    reportPeriod,
    setReportPeriod,
    reportData,
    availableStock,
    loadReport,
    error,
  } = useSms();

  useEffect(() => {
    loadReport();
  }, [reportPeriod, loadReport]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="fade-in">
        <h2 className="text-xl font-semibold text-slate-800">Reports</h2>
        <p className="text-sm text-slate-500">
          Daily, weekly, and monthly stock reports
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 slide-up">
          {error}
        </div>
      )}

      <div className="card slide-up delay-1">
        <div className="row-between mb-3">
          <h3 className="text-base font-semibold text-slate-700">Select Period</h3>
          <button
            type="button"
            className="ghost small-btn inline-flex items-center gap-1 slide-up"
            onClick={handlePrint}
          >
            <Download className="h-3 w-3" />
            Print
          </button>
        </div>
        <div className="inline-flex gap-2">
          {["daily", "weekly", "monthly"].map((period, i) => (
            <button
              key={period}
              type="button"
              className={`small-btn capitalize slide-up delay-${i + 2} ${
                reportPeriod === period ? "" : "ghost"
              }`}
              onClick={() => setReportPeriod(period)}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {reportData && (
        <div className="card slide-up delay-2">
          <div className="flex items-center gap-2 mb-3 fade-in">
            <FileText className="h-5 w-5 text-sky-500" />
            <h3 className="text-base font-semibold text-slate-700 capitalize">
              {reportPeriod} Transaction Summary
            </h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 mb-4">
            <div className="rounded-lg bg-emerald-50 p-3 border border-emerald-200 slide-up delay-1">
              <p className="text-xs text-emerald-600 font-medium">Stock In</p>
              <p className="text-xl font-bold text-emerald-800">
                {reportData.totalStockIn}
              </p>
              <p className="text-xs text-emerald-500">
                {reportData.stockInCount} transactions
              </p>
            </div>
            <div className="rounded-lg bg-rose-50 p-3 border border-rose-200 slide-up delay-2">
              <p className="text-xs text-rose-600 font-medium">Stock Out</p>
              <p className="text-xl font-bold text-rose-800">
                {reportData.totalStockOut}
              </p>
              <p className="text-xs text-rose-500">
                {reportData.stockOutCount} transactions
              </p>
            </div>
            <div className="rounded-lg bg-blue-50 p-3 border border-blue-200 slide-up delay-3">
              <p className="text-xs text-blue-600 font-medium">Net Movement</p>
              <p className={`text-xl font-bold ${reportData.totalStockIn - reportData.totalStockOut >= 0 ? "text-blue-800" : "text-rose-800"}`}>
                {reportData.totalStockIn - reportData.totalStockOut}
              </p>
              <p className="text-xs text-blue-500">In minus Out</p>
            </div>
          </div>

          {reportData.transactions.length > 0 ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Product</th>
                    <th>Warehouse</th>
                    <th>Type</th>
                    <th>Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.transactions.map((tx) => (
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-slate-400">No transactions for this period.</p>
          )}
        </div>
      )}

      <div className="card slide-up delay-3">
        <h3 className="text-base font-semibold text-slate-700 mb-3 fade-in">
          Available Stock
        </h3>
        {availableStock.length === 0 ? (
          <p className="text-sm text-slate-400">No products registered.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Qty In Stock</th>
                  <th>Unit Price</th>
                  <th>Total Value</th>
                </tr>
              </thead>
              <tbody>
                {availableStock.map((p) => (
                  <tr key={p._id}>
                    <td className="font-medium">{p.productCode}</td>
                    <td>{p.productName}</td>
                    <td>{p.category}</td>
                    <td>{p.quantityInStock}</td>
                    <td>{p.unitPrice.toLocaleString()} RWF</td>
                    <td>{(p.quantityInStock * p.unitPrice).toLocaleString()} RWF</td>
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

export default ReportsPage;