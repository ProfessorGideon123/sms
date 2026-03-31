import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Users, FileSpreadsheet } from "lucide-react";

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-slate-50">
      <header className="max-w-6xl mx-auto w-full px-4 py-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-lg font-semibold">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500 text-slate-900 font-bold">
            EP
          </span>
          <span>EPMS</span>
        </span>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 shadow-md hover:bg-sky-400 transition"
        >
          Login
          <ArrowRight className="h-4 w-4" />
        </Link>
      </header>

      <main className="flex-1 flex items-center">
        <div className="max-w-6xl mx-auto w-full px-4 py-10 grid gap-10 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300 ring-1 ring-sky-500/30">
              SmartPark • Employee Payroll Management System
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
              Manage{" "}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                employees & payroll
              </span>{" "}
              in one place.
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl">
              Capture employee details, manage department salaries, and generate monthly payroll reports
              with a modern web-based solution built on the MERN stack.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 hover:bg-sky-400 transition"
              >
                Go to application
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 rounded-lg bg-slate-800 p-2">
                  <Users className="h-4 w-4 text-sky-400" />
                </span>
                <div>
                  <div className="font-medium">Employees</div>
                  <p className="text-slate-400">Register staff with full profile and department.</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-0.5 rounded-lg bg-slate-800 p-2">
                  <FileSpreadsheet className="h-4 w-4 text-emerald-400" />
                </span>
                <div>
                  <div className="font-medium">Payroll</div>
                  <p className="text-slate-400">Generate accurate monthly net salary reports.</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-0.5 rounded-lg bg-slate-800 p-2">
                  <ShieldCheck className="h-4 w-4 text-indigo-400" />
                </span>
                <div>
                  <div className="font-medium">Secure access</div>
                  <p className="text-slate-400">Session-based login for authorized staff only.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-10 bg-sky-500/10 blur-3xl" />
            <div className="relative rounded-2xl border border-slate-800/60 bg-slate-900/60 p-4 shadow-2xl">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
                <div className="flex gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="ml-2 text-[11px] text-slate-400">EPMS • Dashboard preview</span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-[11px] text-slate-200">
                <div className="space-y-2">
                  <div className="rounded-lg bg-slate-800/60 p-2">
                    <div className="text-[10px] text-slate-400 mb-1">Departments</div>
                    <div className="text-lg font-semibold">4</div>
                    <p className="text-[10px] text-slate-400">Carwash, Stock, Mechanic, Admin</p>
                  </div>
                  <div className="rounded-lg bg-slate-800/60 p-2">
                    <div className="text-[10px] text-slate-400 mb-1">Employees</div>
                    <div className="text-lg font-semibold">12</div>
                    <p className="text-[10px] text-slate-400">Sample data for demo.</p>
                  </div>
                </div>
                <div className="col-span-2 rounded-lg bg-slate-800/60 p-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-slate-400">Payroll preview</span>
                    <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] text-sky-300">
                      March 2026
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="truncate">Mukamana Alice</span>
                      <span className="text-emerald-300 font-medium">600,000 RWF</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="truncate">Niyonzima Eric</span>
                      <span className="text-emerald-300 font-medium">450,000 RWF</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="truncate">Uwase Diane</span>
                      <span className="text-emerald-300 font-medium">300,000 RWF</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default HomePage;
