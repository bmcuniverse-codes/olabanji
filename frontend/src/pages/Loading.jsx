import React from "react";
import { AlertTriangle } from "lucide-react";

export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-white px-5 text-gray-900">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-3xl bg-emerald-600 text-white shadow-xl shadow-emerald-100">
          <AlertTriangle size={42} />
        </div>
        <h1 className="text-2xl font-black md:text-4xl">Disaster Report Management System</h1>
        <p className="mt-3 text-gray-600">Preparing a secure emergency response workspace...</p>
        <div className="mt-7 h-2 overflow-hidden rounded-full bg-emerald-50">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-emerald-600" />
        </div>
      </div>
    </div>
  );
}
