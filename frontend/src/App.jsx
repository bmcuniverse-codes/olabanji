import React, { useEffect, useState } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import Loading from "./pages/Loading";
import Intro from "./pages/Intro";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Report from "./pages/Report";
import Reports from "./pages/Reports";
import Emergency from "./pages/Emergency";
import Layout from "./components/Layout";

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

function Private({ children }) {
  return localStorage.getItem("token") ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const [loading, setLoading] = useState(!sessionStorage.getItem("loaded"));

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => {
      sessionStorage.setItem("loaded", "1");
      setLoading(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, [loading]);

  if (loading) return <Loading />;

  return (
    <Routes>
      <Route path="/" element={<Intro />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/app" element={<Private><Layout><Dashboard /></Layout></Private>} />
      <Route path="/report" element={<Private><Layout><Report /></Layout></Private>} />
      <Route path="/reports" element={<Private><Layout><Reports /></Layout></Private>} />
      <Route path="/emergency" element={<Private><Layout><Emergency /></Layout></Private>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
