import React, { useState } from "react";
import api from "../api";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";

function Picker({ setForm }) {
  useMapEvents({
    click(e) {
      setForm((f) => ({ ...f, latitude: e.latlng.lat, longitude: e.latlng.lng }));
    },
  });
  return null;
}

export default function Report() {
  const [ok, setOk] = useState("");
  const [err, setErr] = useState("");
  const [form, setForm] = useState({ title: "", category: "Flood", severity: "Medium", description: "", address: "", city: "", state: "", latitude: 6.5244, longitude: 3.3792 });

  async function submit(e) {
    e.preventDefault();
    setOk("");
    setErr("");
    try {
      await api.post("/reports", form);
      setOk("Disaster report submitted successfully. You can track it under My Reports.");
      setForm({ title: "", category: "Flood", severity: "Medium", description: "", address: "", city: "", state: "", latitude: 6.5244, longitude: 3.3792 });
    } catch (e) {
      setErr(e.response?.data?.message || "Unable to submit report.");
    }
  }

  return (
    <div>
      <h1 className="page-title">Report Disaster</h1>
      <p className="page-subtitle">Provide accurate information so emergency officers can respond quickly.</p>
      {ok && <p className="mt-5 rounded-2xl bg-emerald-50 p-4 font-bold text-emerald-700">{ok}</p>}
      {err && <p className="mt-5 rounded-2xl bg-red-50 p-4 font-bold text-red-600">{err}</p>}

      <form onSubmit={submit} className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="card grid gap-3">
          <input className="input" value={form.title} required placeholder="Report title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{["Flood", "Fire", "Road Accident", "Building Collapse", "Epidemic", "Security Emergency", "Other"].map((x) => <option key={x}>{x}</option>)}</select>
          <select className="input" value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })}>{["Low", "Medium", "High", "Critical"].map((x) => <option key={x}>{x}</option>)}</select>
          <textarea className="input h-32" value={form.description} required placeholder="Describe the incident" onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input className="input" value={form.address} required placeholder="Address" onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <div className="grid gap-3 sm:grid-cols-2">
            <input className="input" value={form.city} placeholder="City" onChange={(e) => setForm({ ...form, city: e.target.value })} />
            <input className="input" value={form.state} placeholder="State" onChange={(e) => setForm({ ...form, state: e.target.value })} />
          </div>
          <button className="btn-primary">Submit Report</button>
        </div>

        <div className="card">
          <h2 className="mb-3 font-black text-gray-950">Select Location on Map</h2>
          <div className="h-[320px] overflow-hidden rounded-2xl md:h-[430px]">
            <MapContainer center={[form.latitude, form.longitude]} zoom={11} className="h-full w-full">
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[form.latitude, form.longitude]} />
              <Picker setForm={setForm} />
            </MapContainer>
          </div>
          <p className="mt-3 text-sm text-gray-500">Lat: {form.latitude.toFixed(4)} | Lng: {form.longitude.toFixed(4)}</p>
        </div>
      </form>
    </div>
  );
}
