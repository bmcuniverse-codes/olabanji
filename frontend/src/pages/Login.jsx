import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [email, setEmail] = useState("user@disaster.com");
  const [password, setPassword] = useState("user123");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/app");
    } catch (e) {
      setErr(e.response?.data?.message || "Login failed. Please check your details.");
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-emerald-50 p-4">
      <form onSubmit={submit} className="card w-full max-w-md">
        <span className="badge bg-emerald-50 text-emerald-700">Secure Login</span>
        <h1 className="mt-3 text-3xl font-black text-gray-950">Welcome Back</h1>
        <p className="mb-5 mt-2 text-gray-600">Login to continue to your dashboard.</p>
        {err && <p className="mb-3 rounded-2xl bg-red-50 p-3 text-sm font-bold text-red-600">{err}</p>}
        <input className="input mb-3" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input className="input mb-4" value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" />
        <button className="btn-primary w-full">Login</button>
        <div className="mt-5 rounded-2xl bg-gray-50 p-4 text-xs leading-6 text-gray-600">
          <p><b>User:</b> user@disaster.com / user123</p>
          <p><b>Admin:</b> admin@disaster.com / admin123</p>
          <p><b>Officer:</b> officer@disaster.com / officer123</p>
        </div>
        <p className="mt-4 text-sm text-gray-600">No account? <Link className="font-black text-emerald-700" to="/register">Register</Link></p>
      </form>
    </div>
  );
}
