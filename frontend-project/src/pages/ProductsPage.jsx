import { useEffect } from "react";
import { useSms } from "../context/useSms";

function ProductsPage() {
  const { products, productForm, setProductForm, submitProduct, loadAll, error, loading } = useSms();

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
        <h2 className="text-xl font-semibold text-slate-800">Products</h2>
        <p className="text-sm text-slate-500">Register and view products</p>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 slide-up">
          {error}
        </div>
      )}

      <div className="card slide-up delay-1">
        <h3 className="text-base font-semibold text-slate-700 mb-3">Add New Product</h3>
        <form className="form" onSubmit={submitProduct}>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              placeholder="Product Code"
              value={productForm.productCode}
              onChange={(e) => setProductForm({ ...productForm, productCode: e.target.value })}
              required
            />
            <input
              placeholder="Product Name"
              value={productForm.productName}
              onChange={(e) => setProductForm({ ...productForm, productName: e.target.value })}
              required
            />
            <input
              placeholder="Category"
              value={productForm.category}
              onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Quantity In Stock"
              min="0"
              value={productForm.quantityInStock}
              onChange={(e) => setProductForm({ ...productForm, quantityInStock: e.target.value })}
              required
            />
            <input
              type="number"
              step="0.01"
              placeholder="Unit Price (RWF)"
              min="0"
              value={productForm.unitPrice}
              onChange={(e) => setProductForm({ ...productForm, unitPrice: e.target.value })}
              required
            />
            <input
              placeholder="Supplier Name"
              value={productForm.supplierName}
              onChange={(e) => setProductForm({ ...productForm, supplierName: e.target.value })}
              required
            />
            <input
              type="date"
              placeholder="Date Received"
              value={productForm.dateReceived}
              onChange={(e) => setProductForm({ ...productForm, dateReceived: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="sm:w-auto slide-up delay-2">Add Product</button>
        </form>
      </div>

      <div className="card slide-up delay-2">
        <h3 className="text-base font-semibold text-slate-700 mb-3">Product List</h3>
        {products.length === 0 ? (
          <p className="text-sm text-slate-400">No products registered yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Supplier</th>
                  <th>Date Received</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td className="font-medium">{p.productCode}</td>
                    <td>{p.productName}</td>
                    <td>{p.category}</td>
                    <td>{p.quantityInStock}</td>
                    <td>{p.unitPrice.toLocaleString()} RWF</td>
                    <td>{p.supplierName}</td>
                    <td>{new Date(p.dateReceived).toLocaleDateString()}</td>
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

export default ProductsPage;
