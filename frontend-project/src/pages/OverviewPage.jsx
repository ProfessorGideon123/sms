import { useEffect } from "react";
import { Building2, Users, BadgeDollarSign, TrendingUp } from "lucide-react";
import { useEpms } from "../context/EpmsContext";

function MetricCard({ label, value, icon, color }) {
  const IconComponent = icon;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{label}</p>
        <span className={`rounded-lg p-2 ${color}`}>
          <IconComponent className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-4 text-3xl font-semibold text-slate-900">{value}</p>
    </div>
  );
}

function OverviewPage() {
  const { departments, employees, salaries, loadAll } = useEpms();

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard Overview</h1>
        <p className="text-sm text-slate-500">Quick insight into EPMS data and operations.</p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Departments"
          value={departments.length}
          icon={Building2}
          color="bg-sky-100 text-sky-700"
        />
        <MetricCard
          label="Employees"
          value={employees.length}
          icon={Users}
          color="bg-emerald-100 text-emerald-700"
        />
        <MetricCard
          label="Salary Entries"
          value={salaries.length}
          icon={BadgeDollarSign}
          color="bg-indigo-100 text-indigo-700"
        />
        <MetricCard
          label="Net Payroll Records"
          value={salaries.filter((s) => s.netSalary > 0).length}
          icon={TrendingUp}
          color="bg-amber-100 text-amber-700"
        />
      </section>
    </div>
  );
}

export default OverviewPage;
