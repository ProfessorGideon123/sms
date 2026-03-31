import { useEffect, useMemo, useState } from "react";
import api from "../api";

const initialDepartment = {
  departmentCode: "",
  departmentName: "",
  grossSalary: "",
  totalDeduction: "",
};

const initialEmployee = {
  employeeNumber: "",
  firstName: "",
  lastName: "",
  address: "",
  position: "",
  telephone: "",
  gender: "Male",
  hiredDate: "",
  department: "",
};

function DashboardPage() {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [salaries, setSalaries] = useState([]);
  const [reportMonth, setReportMonth] = useState("");
  const [reportRows, setReportRows] = useState([]);
  const [departmentForm, setDepartmentForm] = useState(initialDepartment);
  const [employeeForm, setEmployeeForm] = useState(initialEmployee);
  const [salaryForm, setSalaryForm] = useState({
    employee: "",
    month: "",
    grossSalary: "",
    totalDeduction: "",
  });
  const [editingSalaryId, setEditingSalaryId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const selectedEmployee = useMemo(
    () => employees.find((item) => item._id === salaryForm.employee),
    [employees, salaryForm.employee]
  );

  const loadAll = async () => {
    try {
      const [depRes, empRes, salRes] = await Promise.all([
        api.get("/departments"),
        api.get("/employees"),
        api.get("/salaries"),
      ]);
      setDepartments(depRes.data);
      setEmployees(empRes.data);
      setSalaries(salRes.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    api.get("/auth/me").then(loadAll);
  }, []);

  const submitDepartment = async (event) => {
    event.preventDefault();
    try {
      await api.post("/departments", {
        ...departmentForm,
        grossSalary: Number(departmentForm.grossSalary),
        totalDeduction: Number(departmentForm.totalDeduction),
      });
      setDepartmentForm(initialDepartment);
      setError("");
      await loadAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save department");
    }
  };

  const submitEmployee = async (event) => {
    event.preventDefault();
    try {
      await api.post("/employees", employeeForm);
      setEmployeeForm(initialEmployee);
      setError("");
      await loadAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save employee");
    }
  };

  const submitSalary = async (event) => {
    event.preventDefault();
    try {
      const payload = {
        employee: salaryForm.employee,
        month: salaryForm.month,
      };
      if (salaryForm.grossSalary !== "") payload.grossSalary = Number(salaryForm.grossSalary);
      if (salaryForm.totalDeduction !== "") payload.totalDeduction = Number(salaryForm.totalDeduction);

      if (editingSalaryId) {
        await api.put(`/salaries/${editingSalaryId}`, payload);
      } else {
        await api.post("/salaries", payload);
      }

      setSalaryForm({ employee: "", month: "", grossSalary: "", totalDeduction: "" });
      setEditingSalaryId("");
      setError("");
      await loadAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save salary");
    }
  };

  const loadReport = async () => {
    try {
      const res = await api.get(`/reports/monthly-payroll?month=${reportMonth}`);
      setReportRows(res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load report");
    }
  };

  const startEditSalary = (salary) => {
    setEditingSalaryId(salary._id);
    setSalaryForm({
      employee: salary.employee._id,
      month: salary.month,
      grossSalary: String(salary.grossSalary),
      totalDeduction: String(salary.totalDeduction),
    });
  };

  const cancelEditSalary = () => {
    setEditingSalaryId("");
    setSalaryForm({ employee: "", month: "", grossSalary: "", totalDeduction: "" });
  };

  const deleteSalary = async (id) => {
    try {
      await api.delete(`/salaries/${id}`);
      if (editingSalaryId === id) {
        cancelEditSalary();
      }
      setError("");
      await loadAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete salary");
    }
  };

  return (
    <div className="page">
      <header className="mb-3">
        <h2 className="text-xl font-semibold text-slate-900">Employee Payroll Management</h2>
        <p className="text-xs text-slate-500">
          Manage departments, employees, salaries and monthly payroll reports.
        </p>
      </header>
      {error && <div className="card error">{error}</div>}

      <section className="grid">
        <form className="card form slide-up" onSubmit={submitDepartment}>
          <h3>Department</h3>
          <input
            name="departmentCode"
            placeholder="Code (e.g. CW)"
            value={departmentForm.departmentCode}
            onChange={(e) => setDepartmentForm({ ...departmentForm, departmentCode: e.target.value })}
            required
          />
          <input
            name="departmentName"
            placeholder="Department name"
            value={departmentForm.departmentName}
            onChange={(e) => setDepartmentForm({ ...departmentForm, departmentName: e.target.value })}
            required
          />
          <input
            name="grossSalary"
            type="number"
            placeholder="Gross salary"
            value={departmentForm.grossSalary}
            onChange={(e) => setDepartmentForm({ ...departmentForm, grossSalary: e.target.value })}
            required
          />
          <input
            name="totalDeduction"
            type="number"
            placeholder="Total deduction"
            value={departmentForm.totalDeduction}
            onChange={(e) => setDepartmentForm({ ...departmentForm, totalDeduction: e.target.value })}
            required
          />
          <button type="submit">Save Department</button>
        </form>

        <form className="card form slide-up delay-1" onSubmit={submitEmployee}>
          <h3>Employee</h3>
          <input
            placeholder="Employee number"
            value={employeeForm.employeeNumber}
            onChange={(e) => setEmployeeForm({ ...employeeForm, employeeNumber: e.target.value })}
            required
          />
          <input
            placeholder="First name"
            value={employeeForm.firstName}
            onChange={(e) => setEmployeeForm({ ...employeeForm, firstName: e.target.value })}
            required
          />
          <input
            placeholder="Last name"
            value={employeeForm.lastName}
            onChange={(e) => setEmployeeForm({ ...employeeForm, lastName: e.target.value })}
            required
          />
          <input
            placeholder="Address"
            value={employeeForm.address}
            onChange={(e) => setEmployeeForm({ ...employeeForm, address: e.target.value })}
            required
          />
          <input
            placeholder="Position"
            value={employeeForm.position}
            onChange={(e) => setEmployeeForm({ ...employeeForm, position: e.target.value })}
            required
          />
          <input
            placeholder="Telephone"
            value={employeeForm.telephone}
            onChange={(e) => setEmployeeForm({ ...employeeForm, telephone: e.target.value })}
            required
          />
          <select
            value={employeeForm.gender}
            onChange={(e) => setEmployeeForm({ ...employeeForm, gender: e.target.value })}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input
            type="date"
            value={employeeForm.hiredDate}
            onChange={(e) => setEmployeeForm({ ...employeeForm, hiredDate: e.target.value })}
            required
          />
          <select
            value={employeeForm.department}
            onChange={(e) => setEmployeeForm({ ...employeeForm, department: e.target.value })}
            required
          >
            <option value="">Select department</option>
            {departments.map((dep) => (
              <option key={dep._id} value={dep._id}>
                {dep.departmentCode} - {dep.departmentName}
              </option>
            ))}
          </select>
          <button type="submit">Save Employee</button>
        </form>

        <form className="card form slide-up delay-2" onSubmit={submitSalary}>
          <h3>Salary</h3>
          <select
            value={salaryForm.employee}
            onChange={(e) => setSalaryForm({ ...salaryForm, employee: e.target.value })}
            required
          >
            <option value="">Select employee</option>
            {employees.map((emp) => (
              <option key={emp._id} value={emp._id}>
                {emp.firstName} {emp.lastName}
              </option>
            ))}
          </select>
          <input
            type="month"
            value={salaryForm.month}
            onChange={(e) => setSalaryForm({ ...salaryForm, month: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Gross salary (optional)"
            value={salaryForm.grossSalary}
            onChange={(e) => setSalaryForm({ ...salaryForm, grossSalary: e.target.value })}
          />
          <input
            type="number"
            placeholder="Total deduction (optional)"
            value={salaryForm.totalDeduction}
            onChange={(e) => setSalaryForm({ ...salaryForm, totalDeduction: e.target.value })}
          />
          <p>
            Gross: {selectedEmployee?.department?.grossSalary ?? 0} | Deduction:{" "}
            {selectedEmployee?.department?.totalDeduction ?? 0} | Net:{" "}
            {(selectedEmployee?.department?.grossSalary ?? 0) -
              (selectedEmployee?.department?.totalDeduction ?? 0)}
          </p>
          <button type="submit">{editingSalaryId ? "Update Salary" : "Save Salary"}</button>
          {editingSalaryId && (
            <button type="button" className="ghost" onClick={cancelEditSalary}>
              Cancel Edit
            </button>
          )}
        </form>
      </section>

      <section className="card fade-in">
        <div className="row-between">
          <h3>Monthly Payroll Report</h3>
          <div className="inline">
            <input type="month" value={reportMonth} onChange={(e) => setReportMonth(e.target.value)} />
            <button type="button" onClick={loadReport}>
              Load Report
            </button>
          </div>
        </div>
        <div className="table-wrap">
          <table>
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Position</th>
              <th>Department</th>
              <th>Net Salary</th>
            </tr>
          </thead>
          <tbody>
            {!reportRows.length && (
              <tr>
                <td colSpan="5">{loading ? "Loading data..." : "No report rows found for selected month."}</td>
              </tr>
            )}
            {reportRows.map((row, index) => (
              <tr key={`${row.firstName}-${index}`}>
                <td>{row.firstName}</td>
                <td>{row.lastName}</td>
                <td>{row.position}</td>
                <td>{row.department}</td>
                <td>{row.netSalary}</td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </section>

      <section className="card fade-in">
        <h3>Salary Records (Retrieve / Update / Delete)</h3>
        <div className="table-wrap">
          <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Month</th>
              <th>Gross</th>
              <th>Deduction</th>
              <th>Net</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {!salaries.length && (
              <tr>
                <td colSpan="6">{loading ? "Loading data..." : "No salary records available yet."}</td>
              </tr>
            )}
            {salaries.map((item) => (
              <tr key={item._id}>
                <td>
                  {item.employee.firstName} {item.employee.lastName}
                </td>
                <td>{item.month}</td>
                <td>{item.grossSalary}</td>
                <td>{item.totalDeduction}</td>
                <td>{item.netSalary}</td>
                <td className="inline">
                  <button type="button" className="small-btn" onClick={() => startEditSalary(item)}>
                    Edit
                  </button>
                  <button type="button" className="small-btn danger-btn" onClick={() => deleteSalary(item._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </section>

      <section className="card fade-in">
        <h3>Saved Records</h3>
        <p>
          Departments: {departments.length} | Employees: {employees.length} | Salary entries:{" "}
          {salaries.length}
        </p>
      </section>
    </div>
  );
}

export default DashboardPage;
