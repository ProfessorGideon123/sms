import { useEffect, useMemo } from "react";
import { useEpms } from "../context/EpmsContext";

function SalariesPage() {
  const {
    employees,
    salaries,
    salaryForm,
    setSalaryForm,
    submitSalary,
    startEditSalary,
    cancelEditSalary,
    deleteSalary,
    editingSalaryId,
    loadAll,
  } = useEpms();

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const selectedEmployee = useMemo(
    () => employees.find((item) => item._id === salaryForm.employee),
    [employees, salaryForm.employee]
  );

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold text-slate-900">Salaries</h1>

      <form onSubmit={submitSalary} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-base font-semibold mb-3">{editingSalaryId ? "Update Salary" : "Add Salary"}</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <select className="rounded-lg border border-slate-300 p-2.5" value={salaryForm.employee} onChange={(e) => setSalaryForm({ ...salaryForm, employee: e.target.value })} required>
            <option value="">Select Employee</option>
            {employees.map((emp) => (
              <option key={emp._id} value={emp._id}>
                {emp.firstName} {emp.lastName}
              </option>
            ))}
          </select>
          <input className="rounded-lg border border-slate-300 p-2.5" type="month" value={salaryForm.month} onChange={(e) => setSalaryForm({ ...salaryForm, month: e.target.value })} required />
          <input className="rounded-lg border border-slate-300 p-2.5" type="number" placeholder="Gross Salary (optional)" value={salaryForm.grossSalary} onChange={(e) => setSalaryForm({ ...salaryForm, grossSalary: e.target.value })} />
          <input className="rounded-lg border border-slate-300 p-2.5" type="number" placeholder="Deduction (optional)" value={salaryForm.totalDeduction} onChange={(e) => setSalaryForm({ ...salaryForm, totalDeduction: e.target.value })} />
        </div>
        <p className="mt-2 text-xs text-slate-600">
          Gross: {selectedEmployee?.department?.grossSalary ?? 0} | Deduction:{" "}
          {selectedEmployee?.department?.totalDeduction ?? 0}
        </p>
        <div className="mt-3 flex gap-2">
          <button className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500" type="submit">
            {editingSalaryId ? "Update Salary" : "Save Salary"}
          </button>
          {editingSalaryId && (
            <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm" type="button" onClick={cancelEditSalary}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm overflow-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-2 text-left">Employee</th>
              <th className="p-2 text-left">Month</th>
              <th className="p-2 text-left">Gross</th>
              <th className="p-2 text-left">Deduction</th>
              <th className="p-2 text-left">Net</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {salaries.map((item) => (
              <tr key={item._id} className="border-t border-slate-200">
                <td className="p-2">{item.employee.firstName} {item.employee.lastName}</td>
                <td className="p-2">{item.month}</td>
                <td className="p-2">{item.grossSalary}</td>
                <td className="p-2">{item.totalDeduction}</td>
                <td className="p-2">{item.netSalary}</td>
                <td className="p-2">
                  <div className="flex gap-2">
                    <button className="rounded-md bg-indigo-600 px-2.5 py-1 text-xs text-white" type="button" onClick={() => startEditSalary(item)}>Edit</button>
                    <button className="rounded-md bg-rose-600 px-2.5 py-1 text-xs text-white" type="button" onClick={() => deleteSalary(item._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SalariesPage;
