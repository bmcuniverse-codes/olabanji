import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AlertTriangle, LayoutDashboard, FilePlus, ListChecks, PhoneCall, LogOut, Menu, X, ShieldCheck } from "lucide-react";
import { getUser } from "../App";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const user = getUser();
  const [open, setOpen] = useState(false);

  const links = [
    ["/app", LayoutDashboard, "Dashboard"],
    ...(user?.role === "user" ? [["/report", FilePlus, "Report Disaster"]] : []),
    ["/reports", ListChecks, user?.role === "user" ? "My Reports" : user?.role === "officer" ? "Assigned Reports" : "All Reports"],
    ["/emergency", PhoneCall, "Emergency Contacts"],
  ];

  function logout() {
    localStorage.clear();
    navigate("/");
  }

  const roleLabel = user?.role === "admin" ? "Administrator" : user?.role === "officer" ? "Response Officer" : "Public User";

  return (
    <div className="min-h-screen bg-[#f6fbf8] text-gray-900 lg:flex">
      <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-600 p-2 text-white"><AlertTriangle size={20} /></div>
            <div>
              <h1 className="text-sm font-black">Disaster RMS</h1>
              <p className="text-xs text-gray-500">{roleLabel}</p>
            </div>
          </div>
          <button className="rounded-xl border border-emerald-100 p-2" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <aside className={`${open ? "block" : "hidden"} border-r border-emerald-100 bg-white p-5 lg:block lg:w-72 lg:min-h-screen lg:sticky lg:top-0`}>
        <div className="mb-8 hidden items-center gap-3 lg:flex">
          <div className="rounded-2xl bg-emerald-600 p-3 text-white"><AlertTriangle /></div>
          <div>
            <h1 className="font-black text-gray-950">Disaster RMS</h1>
            <p className="text-xs text-gray-500">Emergency reporting portal</p>
          </div>
        </div>

        <div className="mb-5 rounded-3xl bg-emerald-50 p-4">
          <div className="flex items-center gap-2 text-emerald-700"><ShieldCheck size={18} /><span className="text-xs font-black uppercase">{roleLabel}</span></div>
          <h2 className="mt-2 font-black text-gray-950">{user?.name || "User"}</h2>
          <p className="truncate text-xs text-gray-500">{user?.email}</p>
        </div>

        <nav className="grid gap-2">
          {links.map(([to, Icon, label]) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${isActive ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"}`}
            >
              <Icon size={18} />{label}
            </NavLink>
          ))}
        </nav>

        <button onClick={logout} className="mt-8 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-gray-600 hover:bg-red-50 hover:text-red-600">
          <LogOut size={18} /> Logout
        </button>
      </aside>

      <main className="flex-1 p-4 md:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
