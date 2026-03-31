import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function LoginPage() {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      await api.post(endpoint, form);
      navigate("/app");
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <div className="auth-layout">
      <section className="auth-side fade-in">
        <h1>EPMS</h1>
        <p>Employee Payroll Management System</p>
        <ul>
          <li>Manage employees and departments</li>
          <li>Generate monthly payroll reports</li>
          <li>Track salary records with secure login</li>
        </ul>
      </section>

      <div className="page center-page">
        <form className="card form auth-card slide-up" onSubmit={onSubmit}>
          <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>
          <p>{isRegister ? "Register to continue" : "Sign in to your dashboard"}</p>
          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={onChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={onChange}
            required
          />
          {error && <small className="error">{error}</small>}
          <button type="submit">{isRegister ? "Register" : "Login"}</button>
          <button type="button" className="ghost" onClick={() => setIsRegister((v) => !v)}>
            {isRegister ? "I already have an account" : "Create account"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
