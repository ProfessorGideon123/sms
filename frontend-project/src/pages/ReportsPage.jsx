import { useEffect } from "react";
import { useEpms } from "../context/EpmsContext";

function ReportsPage() {
  const { reportMonth, setReportMonth, reportRows, loadReport, loadAll } = useEpms();

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold text-slate-900">Monthly Reports</h1>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label className="mb-1 block text-xs text-slate-500">Select month</label>
            <input
              type="month"
              className="rounded-lg border border-slate-300 p-2.5"
              value={reportMonth}
              onChange={(e) => setReportMonth(e.target.value)}
            />
          </div>
          <button
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500"
            type="button"
            onClick={loadReport}
          >
            Load Report
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm overflow-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-2 text-left">First Name</th>
              <th className="p-2 text-left">Last Name</th>
              <th className="p-2 text-left">Position</th>
              <th className="p-2 text-left">Department</th>
              <th className="p-2 text-left">Net Salary</th>
            </tr>
          </thead>
          <tbody>
            {!reportRows.length && (
              <tr className="border-t border-slate-200">
                <td className="p-2 text-slate-500" colSpan="5">
                  No report rows loaded yet.
                </td>
              </tr>
            )}
            {reportRows.map((row, index) => (
              <tr key={`${row.firstName}-${index}`} className="border-t border-slate-200">
                <td className="p-2">{row.firstName}</td>
                <td className="p-2">{row.lastName}</td>
                <td className="p-2">{row.position}</td>
                <td className="p-2">{row.department}</td>
                <td className="p-2">{row.netSalary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ReportsPage;
