import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ShieldCheck, MapPin, Users, CheckCircle2 } from "lucide-react";

export default function Intro() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <section className="mx-auto max-w-7xl px-5 py-6 md:py-10">
        <nav className="flex flex-col gap-4 rounded-3xl border border-emerald-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-600 p-3 text-white"><AlertTriangle /></div>
            <div>
              <b className="text-lg">Disaster RMS</b>
              <p className="text-xs text-gray-500">Online Disaster Report Management System</p>
            </div>
          </div>
          <Link className="btn-primary w-full sm:w-auto" to="/login">Proceed to System</Link>
        </nav>

        <div className="grid gap-10 py-12 md:grid-cols-2 md:items-center md:py-16">
          <div>
            <span className="badge bg-emerald-50 text-emerald-700">Computer Science Project</span>
            <h1 className="mt-5 text-4xl font-black leading-tight text-gray-950 md:text-6xl">Design and Implementation of an Online Disaster Report Management System</h1>
            <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">A full-stack web platform for reporting disasters, verifying reports, assigning response officers, tracking emergency status, and improving disaster communication.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className="btn-primary">Create User Account</Link>
              <Link to="/login" className="btn-secondary">Login</Link>
            </div>
          </div>

          <div className="card bg-emerald-50/60">
            <AlertTriangle size={52} className="text-emerald-700" />
            <h2 className="mt-4 text-2xl font-black">Project Information</h2>
            <div className="mt-5 grid gap-3 text-sm text-gray-700">
              <p><b>Student:</b> Oduwole Olabanji Hassan</p>
              <p><b>Department:</b> Computer Science</p>
              <p><b>Matric No:</b> 220303010008</p>
              <p><b>Prepared with support from:</b> Bada Muiz Chika</p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[[ShieldCheck, "Verified Reports"], [MapPin, "Location Mapping"], [Users, "Three User Roles"]].map(([Icon, label]) => (
            <div className="card" key={label}>
              <Icon className="text-emerald-700" />
              <h3 className="mt-3 font-black">{label}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Built for fast disaster communication and response coordination.</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-3 rounded-3xl bg-gray-950 p-5 text-white md:grid-cols-3">
          {["Public users submit only their own reports", "Admins verify and assign reports", "Officers only see assigned cases"].map((item) => (
            <div className="flex gap-3" key={item}><CheckCircle2 className="shrink-0 text-emerald-400" /><p className="text-sm text-gray-200">{item}</p></div>
          ))}
        </div>
      </section>
    </div>
  );
}
