import React from "react";
import { PhoneCall, ShieldAlert } from "lucide-react";

export default function Emergency() {
  const contacts = [["National Emergency Number", "112"], ["Fire Service", "112"], ["Police Emergency", "112"], ["Medical Emergency", "112"], ["Local Response Desk", "0800-DISASTER"]];
  return (
    <div>
      <h1 className="page-title">Emergency Contacts</h1>
      <p className="page-subtitle">Use these contacts when immediate emergency response is required.</p>
      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {contacts.map(([label, number]) => (
          <div className="card" key={label}>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><PhoneCall /></div>
            <p className="font-bold text-gray-500">{label}</p>
            <h2 className="mt-2 text-3xl font-black text-emerald-700">{number}</h2>
          </div>
        ))}
      </div>
      <div className="card mt-6">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-1 shrink-0 text-emerald-700" />
          <div>
            <h2 className="font-black text-gray-950">Safety Instruction</h2>
            <p className="mt-2 leading-7 text-gray-600">Move away from danger, contact emergency services, provide accurate location details, and avoid spreading unverified information.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
