"use client";
import { useState } from "react";

type Application = {
  company: string;
  role: string;
  status: string;
};

export default function Dashboard() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();

    const newApp = { company, role, status };// take input
    setApplications([...applications, newApp]);// copy
    //reset the feild
    setCompany("");
    setRole("");
    setStatus("Applied");
  }

  return (
    <main className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Form */}
      <form onSubmit={handleAdd} className="mb-6 space-y-3">
        <input
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="p-2 text-black"
          required
        />
        <input
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="p-2 text-black"
          required
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="p-2 text-black"
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
        </select>

        <button className="bg-blue-500 px-4 py-2 rounded">
          Add Application
        </button>
      </form>

      {/* List */}
      <div className="space-y-2">
        {applications.map((app, index) => (
          <div
            key={index}
            className="bg-gray-800 p-3 rounded flex justify-between"
          >
            <span>{app.company}</span>
            <span>{app.role}</span>
            <span>{app.status}</span>
          </div>
        ))}
      </div>
    </main>
  );
}