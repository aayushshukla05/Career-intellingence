"use client";
import { useState, useEffect } from "react";

type Application = {
  id: string;
  company: string;
  role: string;
  status: string;
};

export default function Dashboard() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [loading, setLoading] = useState(false);

  // ✅ Fetch data on page load
  useEffect(() => {
    const fetchApps = async () => {
      try {
        const res = await fetch("/api/applications");
        const data = await res.json();
        setApplications(data);
      } catch (err) {
        console.error("Error fetching applications:", err);
      }
    };

    fetchApps();
  }, []);

  // ✅ Add new application
  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);

      await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company,
          role,
          status,
        }),
      });

      setCompany("");
      setRole("");
      setStatus("Applied");

      const res = await fetch("/api/applications");
      const data = await res.json();
      setApplications(data);
    } catch (err) {
      console.error("Error adding application:", err);
    } finally {
      setLoading(false);
    }
  }

  // ✅ Update status
  async function handleStatusChange(id: string, newStatus: string) {
    try {
      await fetch("/api/applications", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
          status: newStatus,
        }),
      });

      const res = await fetch("/api/applications");
      const data = await res.json();
      setApplications(data);
    } catch (err) {
      console.error("Error updating status:", err);
    }
  }

  // ✅ Delete application
  async function handleDelete(id: string) {
    try {
      await fetch("/api/applications", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const res = await fetch("/api/applications");
      const data = await res.json();
      setApplications(data);
    } catch (err) {
      console.error("Error deleting:", err);
    }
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

        <button
          disabled={loading}
          className="bg-blue-500 px-4 py-2 rounded"
        >
          {loading ? "Adding..." : "Add Application"}
        </button>
      </form>

      {/* List */}
      <div className="space-y-2">
        {applications.map((app) => (
          <div
            key={app.id}
            className="bg-gray-800 p-3 rounded flex justify-between items-center"
          >
            <span>{app.company}</span>
            <span>{app.role}</span>

            <select
              value={app.status}
              onChange={(e) =>
                handleStatusChange(app.id, e.target.value)
              }
              className="text-black p-1 rounded"
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
            </select>

            <button
              onClick={() => handleDelete(app.id)}
              className="bg-red-500 px-2 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}