import { useEffect } from "react";
import { useEpms } from "../context/EpmsContext";

function DepartmentsPage() {
  const { departments, departmentForm, setDepartmentForm, submitDepartment, loadAll } = useEpms();

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold text-slate-900">Departments</h1>

      <form onSubmit={submitDepartment} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-base font-semibold mb-3">Add Department</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <input className="rounded-lg border border-slate-300 p-2.5" placeholder="Department Code" value={departmentForm.departmentCode} onChange={(e) => setDepartmentForm({ ...departmentForm, departmentCode: e.target.value })} required />
          <input className="rounded-lg border border-slate-300 p-2.5" placeholder="Department Name" value={departmentForm.departmentName} onChange={(e) => setDepartmentForm({ ...departmentForm, departmentName: e.target.value })} required />
          <input className="rounded-lg border border-slate-300 p-2.5" type="number" placeholder="Gross Salary" value={departmentForm.grossSalary} onChange={(e) => setDepartmentForm({ ...departmentForm, grossSalary: e.target.value })} required />
          <input className="rounded-lg border border-slate-300 p-2.5" type="number" placeholder="Total Deduction" value={departmentForm.totalDeduction} onChange={(e) => setDepartmentForm({ ...departmentForm, totalDeduction: e.target.value })} required />
        </div>
        <button className="mt-3 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500" type="submit">
          Save Department
        </button>
      </form>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm overflow-auto">
        <table className="w-full min-w-[620px] text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-2 text-left">Code</th>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Gross Salary</th>
              <th className="p-2 text-left">Deduction</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dep) => (
              <tr key={dep._id} className="border-t border-slate-200">
                <td className="p-2">{dep.departmentCode}</td>
                <td className="p-2">{dep.departmentName}</td>
                <td className="p-2">{dep.grossSalary}</td>
                <td className="p-2">{dep.totalDeduction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DepartmentsPage;
