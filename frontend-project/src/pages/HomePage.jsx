import { Package, Warehouse, ArrowLeftRight, BarChart3 } from "lucide-react";

const features = [
  { icon: Package, title: "Product Management", desc: "Register and track all products with categories and suppliers", color: "text-emerald-600" },
  { icon: Warehouse, title: "Warehouse Management", desc: "Manage multiple warehouse locations efficiently", color: "text-blue-600" },
  { icon: ArrowLeftRight, title: "Stock Transactions", desc: "Record stock in and out movements with full audit trail", color: "text-cyan-600" },
  { icon: BarChart3, title: "Reports & Analytics", desc: "Generate daily, weekly, and monthly stock reports", color: "text-amber-600" },
];

function HomePage() {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <header className="bg-white/80 backdrop-blur border-b border-slate-200 fade-in">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-slate-950 font-bold text-lg">
              SMS
            </span>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Stock Management System</h1>
              <p className="text-sm text-slate-500">StockHub Ltd</p>
            </div>
          </div>
          <a href="/login" className="small-btn ghost">
            Sign In
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto px-4 py-12">
        <section className="text-center mb-12 slide-up">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Streamline Your Inventory Management
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Track products, manage warehouses, record stock transactions, and generate comprehensive reports
            for informed business decisions.
          </p>
        </section>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className={`card text-center slide-up delay-${i + 1}`}>
                <Icon className={`h-12 w-12 ${f.color} mx-auto mb-3`} />
                <h3 className="font-semibold text-slate-700">{f.title}</h3>
                <p className="text-sm text-slate-500 mt-1">{f.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center slide-up delay-2">
          <a href="/login" className="inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-emerald-700 transition">
            Get Started - Sign In Now
          </a>
        </div>
      </main>

      <footer className="bg-white/80 backdrop-blur border-t border-slate-200 py-4 text-center text-sm text-slate-500 fade-in">
        &copy; 2026 StockHub Ltd - Stock Management System
      </footer>
    </div>
  );
}

export default HomePage;