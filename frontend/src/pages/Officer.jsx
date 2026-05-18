import React from "react";

export default function Officer() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-5">
        Response Officer Dashboard
      </h1>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-white shadow rounded-2xl p-5">
          <h2 className="font-bold text-xl mb-3">
            Assigned Emergencies
          </h2>

          <ul className="space-y-3">
            <li className="border rounded-xl p-3">
              Flood at Lekki Phase 1
            </li>

            <li className="border rounded-xl p-3">
              Fire Outbreak at Ikeja
            </li>
          </ul>
        </div>

        <div className="bg-white shadow rounded-2xl p-5">
          <h2 className="font-bold text-xl mb-3">
            Update Emergency Status
          </h2>

          <select className="border p-3 rounded-xl w-full">
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>

          <button className="bg-red-600 text-white px-5 py-3 rounded-xl mt-5">
            Update Status
          </button>
        </div>
      </div>
    </div>
  );
}