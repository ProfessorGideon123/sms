import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, Warehouse, ArrowLeftRight, FileText, LogOut } from "lucide-react";
import { useEffect } from "react";
import api from "../api";
import { useSms } from "../context/useSms";

const links = [
  { to: "/app/overview", label: "Dashboard", icon: LayoutDashboard },
  { to: "/app/products", label: "Products", icon: Package },
  { to: "/app/warehouses", label: "Warehouses", icon: Warehouse },
  { to: "/app/transactions", label: "Transactions", icon: ArrowLeftRight },
  { to: "/app/reports", label: "Reports", icon: FileText },
];

function AppLayout() {
  const navigate = useNavigate();
  const { error, loadAll } = useSms();

  useEffect(() => {
    api.get("/auth/me").then(loadAll).catch(() => navigate("/login"));
  }, [navigate, loadAll]);

  const logout = async () => {
    await api.post("/auth/logout");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <aside className="hidden md:flex w-64 flex-col border-r border-slate-200 bg-white/90 backdrop-blur">
        <div className="px-4 py-3 flex items-center gap-2 border-b border-slate-200">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500 text-[13px] font-semibold text-slate-950">
            SH
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-900">SMS</span>
            <span className="text-[11px] text-slate-500">StockHub Stock Management</span>
          </div>
        </div>

        <nav className="flex-1 px-2 py-3 space-y-1 text-sm">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  [
                    "flex items-center gap-2 rounded-md px-3 py-2 transition",
                    isActive
                      ? "bg-emerald-500 text-slate-950 shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                  ].join(" ")
                }
              >
                <Icon className="h-4 w-4" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={logout}
          className="m-3 inline-flex items-center justify-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200">
          <span className="inline-flex items-center gap-2 text-sm font-semibold">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500 text-[13px] font-semibold text-slate-950">
              SH
            </span>
            <span>SMS</span>
          </span>
          <button
            type="button"
            onClick={logout}
            className="rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-700"
          >
            Logout
          </button>
        </header>

<main className="flex-1 p-3 sm:p-4 lg:p-6 fade-in">
           {error && (
             <div className="mb-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 slide-up">
               {error}
             </div>
           )}
           <Outlet />
         </main>
      </div>
    </div>
  );
}

export default AppLayout;
