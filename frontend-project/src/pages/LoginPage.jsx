import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Package } from "lucide-react";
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
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <header className="bg-white/80 backdrop-blur border-b border-slate-200 fade-in">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-slate-950 font-bold text-lg slide-up">
              SMS
            </span>
            <div className="slide-up delay-1">
              <h1 className="text-xl font-bold text-slate-800">Stock Management System</h1>
              <p className="text-sm text-slate-500">StockHub Ltd</p>
            </div>
          </div>
          <a href="/" className="small-btn ghost slide-up delay-2">
            Back to Home
          </a>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <form className="bg-white border border-slate-200 rounded-xl shadow-2xl p-8 w-full max-w-md auth-form-entrance" onSubmit={onSubmit}>
          <div className="flex items-center gap-3 mb-6 slide-up delay-1">
            <Package className="h-8 w-8 text-emerald-600 animate-pulse" />
            <h2 className="text-2xl font-bold text-slate-800">
              {isRegister ? "Create Account" : "Welcome Back"}
            </h2>
          </div>
          <p className="text-slate-500 mb-6 fade-in delay-2">
            {isRegister ? "Register to start managing your inventory" : "Sign in to access your dashboard"}
          </p>

          <div className="space-y-4">
            <input
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={onChange}
              required
              className="slide-up delay-1"
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={onChange}
              required
              className="slide-up delay-2"
            />
          </div>

          {error && <small className="error mt-3 block slide-up">{error}</small>}

          <button type="submit" className="w-full mt-6 hover:scale-105 transition-transform slide-up delay-2">
            {isRegister ? "Register" : "Login"}
          </button>

          <button type="button" className="ghost w-full mt-3 hover:scale-105 transition-transform slide-up delay-2" onClick={() => setIsRegister((v) => !v)}>
            {isRegister ? "I already have an account" : "Create account"}
          </button>
        </form>
      </main>

      <footer className="bg-white/80 backdrop-blur border-t border-slate-200 py-4 text-center text-sm text-slate-500 fade-in delay-2">
        &copy; 2026 StockHub Ltd - Stock Management System
      </footer>
    </div>
  );
}

export default LoginPage;