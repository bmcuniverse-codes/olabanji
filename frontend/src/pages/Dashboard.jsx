import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FilePlus, ListChecks, ShieldCheck, Users, Clock3, CheckCircle2 } from "lucide-react";
import api from "../api";
import { getUser } from "../App";

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const user = getUser();

  useEffect(() => {
    if (user?.role !== "user") {
      api.get("/reports/stats").then((r) => setStats(r.data)).catch(() => {});
    } else {
      api.get("/reports/mine").then((r) => {
        const reports = r.data || [];
        setStats({
          total: reports.length,
          pending: reports.filter((x) => x.status === "Pending").length,
          progress: reports.filter((x) => x.status === "In Progress").length,
          resolved: reports.filter((x) => x.status === "Resolved").length,
        });
      }).catch(() => {});
    }
  }, [user?.role]);

  const title = user?.role === "admin" ? "Admin Dashboard" : user?.role === "officer" ? "Response Officer Dashboard" : "User Dashboard";
  const subtitle = user?.role === "user"
    ? "Submit new disaster reports and track only the reports you personally submitted."
    : user?.role === "officer"
      ? "View only cases assigned to you and update response progress."
      : "Verify reports, assign officers, and monitor disaster response activity.";

  const cards = [
    ["Total Reports", stats.total || 0, Users],
    ["Pending", stats.pending || 0, Clock3],
    ["In Progress", stats.progress || 0, ShieldCheck],
    ["Resolved", stats.resolved || 0, CheckCircle2],
  ];

  return (
    <div>
      <div className="mb-6 rounded-3xl bg-gradient-to-br from-emerald-700 to-emerald-500 p-6 text-white shadow-xl shadow-emerald-100 md:p-8">
        <span className="badge bg-white/15 text-white">{user?.role?.toUpperCase()}</span>
        <h1 className="mt-4 text-3xl font-black md:text-5xl">{title}</h1>
        <p className="mt-3 max-w-3xl leading-7 text-emerald-50">{subtitle}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value, Icon]) => (
          <div className="card" key={label}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-gray-500">{label}</p>
                <h2 className="mt-2 text-3xl font-black text-gray-950">{value}</h2>
              </div>
              <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700"><Icon /></div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-xl font-black text-gray-950">System Objective</h2>
          <p className="mt-3 leading-7 text-gray-600">This system provides a fast, reliable and organized digital platform for reporting disaster incidents, verifying reports, assigning response officers and monitoring resolution progress.</p>
        </div>
        <div className="card">
          <h2 className="text-xl font-black text-gray-950">Quick Actions</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {user?.role === "user" && <Link className="btn-primary" to="/report"><FilePlus size={18} /> Submit Report</Link>}
            <Link className="btn-secondary" to="/reports"><ListChecks size={18} /> {user?.role === "user" ? "My Reports" : "View Reports"}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
