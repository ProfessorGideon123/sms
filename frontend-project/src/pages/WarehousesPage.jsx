import { useEffect } from "react";
import { useSms } from "../context/useSms";

function WarehousesPage() {
  const { warehouses, warehouseForm, setWarehouseForm, submitWarehouse, loadAll, error, loading } = useSms();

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
        <h2 className="text-xl font-semibold text-slate-800">Warehouses</h2>
        <p className="text-sm text-slate-500">Manage warehouse locations</p>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 slide-up">
          {error}
        </div>
      )}

      <div className="card slide-up delay-1">
        <h3 className="text-base font-semibold text-slate-700 mb-3">Add New Warehouse</h3>
        <form className="form" onSubmit={submitWarehouse}>
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              placeholder="Warehouse Code"
              value={warehouseForm.warehouseCode}
              onChange={(e) => setWarehouseForm({ ...warehouseForm, warehouseCode: e.target.value })}
              required
            />
            <input
              placeholder="Warehouse Name"
              value={warehouseForm.warehouseName}
              onChange={(e) => setWarehouseForm({ ...warehouseForm, warehouseName: e.target.value })}
              required
            />
            <input
              placeholder="Warehouse Location"
              value={warehouseForm.warehouseLocation}
              onChange={(e) => setWarehouseForm({ ...warehouseForm, warehouseLocation: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="sm:w-auto slide-up delay-2">Add Warehouse</button>
        </form>
      </div>

      <div className="card slide-up delay-2">
        <h3 className="text-base font-semibold text-slate-700 mb-3">Warehouse List</h3>
        {warehouses.length === 0 ? (
          <p className="text-sm text-slate-400">No warehouses registered yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Location</th>
                </tr>
              </thead>
              <tbody>
                {warehouses.map((w) => (
                  <tr key={w._id}>
                    <td className="font-medium">{w.warehouseCode}</td>
                    <td>{w.warehouseName}</td>
                    <td>{w.warehouseLocation}</td>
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

export default WarehousesPage;
