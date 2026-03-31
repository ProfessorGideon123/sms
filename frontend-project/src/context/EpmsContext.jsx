import { createContext, useCallback, useContext, useState } from "react";
import api from "../api";

const EpmsContext = createContext(null);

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

const initialSalary = {
  employee: "",
  month: "",
  grossSalary: "",
  totalDeduction: "",
};

export function EpmsProvider({ children }) {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [salaries, setSalaries] = useState([]);
  const [reportMonth, setReportMonth] = useState("");
  const [reportRows, setReportRows] = useState([]);
  const [departmentForm, setDepartmentForm] = useState(initialDepartment);
  const [employeeForm, setEmployeeForm] = useState(initialEmployee);
  const [salaryForm, setSalaryForm] = useState(initialSalary);
  const [editingSalaryId, setEditingSalaryId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [depRes, empRes, salRes] = await Promise.all([
        api.get("/departments"),
        api.get("/employees"),
        api.get("/salaries"),
      ]);
      setDepartments(depRes.data);
      setEmployees(empRes.data);
      setSalaries(salRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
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
      const payload = { employee: salaryForm.employee, month: salaryForm.month };
      if (salaryForm.grossSalary !== "") payload.grossSalary = Number(salaryForm.grossSalary);
      if (salaryForm.totalDeduction !== "") payload.totalDeduction = Number(salaryForm.totalDeduction);

      if (editingSalaryId) {
        await api.put(`/salaries/${editingSalaryId}`, payload);
      } else {
        await api.post("/salaries", payload);
      }

      setSalaryForm(initialSalary);
      setEditingSalaryId("");
      setError("");
      await loadAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save salary");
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
    setSalaryForm(initialSalary);
  };

  const deleteSalary = async (id) => {
    try {
      await api.delete(`/salaries/${id}`);
      if (editingSalaryId === id) cancelEditSalary();
      setError("");
      await loadAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete salary");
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

  const value = {
    departments,
    employees,
    salaries,
    reportMonth,
    reportRows,
    departmentForm,
    employeeForm,
    salaryForm,
    editingSalaryId,
    error,
    loading,
    setDepartmentForm,
    setEmployeeForm,
    setSalaryForm,
    setReportMonth,
    loadAll,
    submitDepartment,
    submitEmployee,
    submitSalary,
    startEditSalary,
    cancelEditSalary,
    deleteSalary,
    loadReport,
  };

  return <EpmsContext.Provider value={value}>{children}</EpmsContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useEpms() {
  const ctx = useContext(EpmsContext);
  if (!ctx) throw new Error("useEpms must be used within EpmsProvider");
  return ctx;
}
