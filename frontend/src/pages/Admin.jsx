import React from "react";

export default function Admin() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white shadow rounded-2xl p-5">
          <h2 className="font-bold text-xl">Total Reports</h2>
          <p className="text-3xl mt-3 text-red-600">128</p>
        </div>

        <div className="bg-white shadow rounded-2xl p-5">
          <h2 className="font-bold text-xl">Pending Reports</h2>
          <p className="text-3xl mt-3 text-yellow-500">18</p>
        </div>

        <div className="bg-white shadow rounded-2xl p-5">
          <h2 className="font-bold text-xl">Resolved Cases</h2>
          <p className="text-3xl mt-3 text-green-600">92</p>
        </div>
      </div>

      <div className="bg-white mt-8 shadow rounded-2xl p-5">
        <h2 className="text-2xl font-bold mb-4">Manage Reports</h2>

        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th>Disaster</th>
              <th>Status</th>
              <th>Location</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td>Flood</td>
              <td className="text-yellow-600">Pending</td>
              <td>Lagos</td>
            </tr>

            <tr className="border-b">
              <td>Fire Outbreak</td>
              <td className="text-green-600">Resolved</td>
              <td>Abuja</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}