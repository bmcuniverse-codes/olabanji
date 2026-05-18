import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      const { data } = await api.post("/auth/register", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/app");
    } catch (e) {
      setErr(e.response?.data?.message || "Registration failed.");
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-emerald-50 p-4">
      <form onSubmit={submit} className="card w-full max-w-md">
        <span className="badge bg-emerald-50 text-emerald-700">Public User Registration</span>
        <h1 className="mt-3 text-3xl font-black text-gray-950">Create Account</h1>
        <p className="mb-5 mt-2 text-gray-600">Register to submit and track your disaster reports.</p>
        {err && <p className="mb-3 rounded-2xl bg-red-50 p-3 text-sm font-bold text-red-600">{err}</p>}
        {[
          ["name", "Full name", "text"],
          ["email", "Email address", "email"],
          ["phone", "Phone number", "text"],
          ["password", "Password", "password"],
        ].map(([key, label, type]) => (
          <input key={key} className="input mb-3" type={type} placeholder={label} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} required />
        ))}
        <button className="btn-primary w-full">Register</button>
        <p className="mt-4 text-sm text-gray-600">Already registered? <Link className="font-black text-emerald-700" to="/login">Login</Link></p>
      </form>
    </div>
  );
}
