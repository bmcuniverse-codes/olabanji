import React, { useEffect, useState } from "react";
import api from "../api";
import { getUser } from "../App";
import { MapPin, UserRound, ShieldCheck } from "lucide-react";

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = getUser();

  async function load() {
    setLoading(true);
    const url = user?.role === "user" ? "/reports/mine" : "/reports";
    const { data } = await api.get(url);
    setReports(data || []);
    if (user?.role === "admin") {
      const officersRes = await api.get("/reports/officers/list");
      setOfficers(officersRes.data || []);
    }
    setLoading(false);
  }

  useEffect(() => { load().catch(() => setLoading(false)); }, []);

  async function update(id, patch) {
    await api.patch(`/reports/${id}`, patch);
    load();
  }

  const heading = user?.role === "user" ? "My Reports" : user?.role === "officer" ? "Assigned Reports" : "All Disaster Reports";
  const subtitle = user?.role === "user"
    ? "Only disaster reports submitted by your own account are shown here."
    : user?.role === "officer"
      ? "Only reports assigned to you by the administrator are shown here."
      : "Admin can view all reports, update status and assign response officers.";

  return (
    <div>
      <h1 className="page-title">{heading}</h1>
      <p className="page-subtitle">{subtitle}</p>

      {loading ? <div className="card mt-6">Loading reports...</div> : reports.length === 0 ? (
        <div className="card mt-6 text-center">
          <h2 className="text-xl font-black text-gray-950">No reports found</h2>
          <p className="mt-2 text-gray-600">There are no reports available for this account yet.</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4">
          {reports.map((r) => (
            <div className="card" key={r._id}>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="badge bg-emerald-50 text-emerald-700">{r.category}</span>
                    <span className="badge bg-gray-100 text-gray-700">{r.severity}</span>
                    <span className="badge bg-blue-50 text-blue-700">{r.status}</span>
                  </div>
                  <h2 className="text-xl font-black text-gray-950">{r.title}</h2>
                  <p className="mt-2 leading-7 text-gray-600">{r.description}</p>
                  <div className="mt-4 grid gap-2 text-sm text-gray-500 md:grid-cols-2">
                    <p className="flex gap-2"><MapPin size={16} className="shrink-0 text-emerald-700" /> {r.address}{r.city ? `, ${r.city}` : ""}{r.state ? `, ${r.state}` : ""}</p>
                    {user?.role !== "user" && <p className="flex gap-2"><UserRound size={16} className="shrink-0 text-emerald-700" /> Reporter: {r.reporter?.name || "Unknown"}</p>}
                    {user?.role === "admin" && <p className="flex gap-2"><ShieldCheck size={16} className="shrink-0 text-emerald-700" /> Officer: {r.assignedOfficer?.name || "Not assigned"}</p>}
                  </div>
                </div>

                {user?.role === "admin" && (
                  <div className="grid w-full gap-3 lg:w-72">
                    <select className="input" value={r.status} onChange={(e) => update(r._id, { status: e.target.value })}>
                      {["Pending", "Verified", "In Progress", "Resolved", "Rejected"].map((x) => <option key={x}>{x}</option>)}
                    </select>
                    <select className="input" value={r.assignedOfficer?._id || ""} onChange={(e) => update(r._id, { assignedOfficer: e.target.value || null })}>
                      <option value="">Assign officer</option>
                      {officers.map((o) => <option key={o._id} value={o._id}>{o.name}</option>)}
                    </select>
                  </div>
                )}

                {user?.role === "officer" && (
                  <div className="grid w-full gap-3 lg:w-64">
                    <button className="btn-primary" onClick={() => update(r._id, { status: "In Progress", officerUpdate: "Response action started" })}>Start Response</button>
                    <button className="btn-secondary" onClick={() => update(r._id, { status: "Resolved", officerUpdate: "Disaster response completed" })}>Mark Resolved</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
