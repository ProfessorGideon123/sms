import { useEffect } from "react";
import { useEpms } from "../context/EpmsContext";

function EmployeesPage() {
  const { employees, departments, employeeForm, setEmployeeForm, submitEmployee, loadAll } = useEpms();

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold text-slate-900">Employees</h1>

      <form onSubmit={submitEmployee} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-base font-semibold mb-3">Add Employee</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <input className="rounded-lg border border-slate-300 p-2.5" placeholder="Employee Number" value={employeeForm.employeeNumber} onChange={(e) => setEmployeeForm({ ...employeeForm, employeeNumber: e.target.value })} required />
          <input className="rounded-lg border border-slate-300 p-2.5" placeholder="First Name" value={employeeForm.firstName} onChange={(e) => setEmployeeForm({ ...employeeForm, firstName: e.target.value })} required />
          <input className="rounded-lg border border-slate-300 p-2.5" placeholder="Last Name" value={employeeForm.lastName} onChange={(e) => setEmployeeForm({ ...employeeForm, lastName: e.target.value })} required />
          <input className="rounded-lg border border-slate-300 p-2.5" placeholder="Address" value={employeeForm.address} onChange={(e) => setEmployeeForm({ ...employeeForm, address: e.target.value })} required />
          <input className="rounded-lg border border-slate-300 p-2.5" placeholder="Position" value={employeeForm.position} onChange={(e) => setEmployeeForm({ ...employeeForm, position: e.target.value })} required />
          <input className="rounded-lg border border-slate-300 p-2.5" placeholder="Telephone" value={employeeForm.telephone} onChange={(e) => setEmployeeForm({ ...employeeForm, telephone: e.target.value })} required />
          <select className="rounded-lg border border-slate-300 p-2.5" value={employeeForm.gender} onChange={(e) => setEmployeeForm({ ...employeeForm, gender: e.target.value })}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input className="rounded-lg border border-slate-300 p-2.5" type="date" value={employeeForm.hiredDate} onChange={(e) => setEmployeeForm({ ...employeeForm, hiredDate: e.target.value })} required />
          <select className="rounded-lg border border-slate-300 p-2.5 md:col-span-2" value={employeeForm.department} onChange={(e) => setEmployeeForm({ ...employeeForm, department: e.target.value })} required>
            <option value="">Select Department</option>
            {departments.map((dep) => (
              <option key={dep._id} value={dep._id}>
                {dep.departmentCode} - {dep.departmentName}
              </option>
            ))}
          </select>
        </div>
        <button className="mt-3 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500" type="submit">
          Save Employee
        </button>
      </form>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm overflow-auto">
        <table className="w-full min-w-[800px] text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-2 text-left">Emp No</th>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Position</th>
              <th className="p-2 text-left">Department</th>
              <th className="p-2 text-left">Telephone</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id} className="border-t border-slate-200">
                <td className="p-2">{emp.employeeNumber}</td>
                <td className="p-2">{emp.firstName} {emp.lastName}</td>
                <td className="p-2">{emp.position}</td>
                <td className="p-2">{emp.department?.departmentName}</td>
                <td className="p-2">{emp.telephone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeesPage;
