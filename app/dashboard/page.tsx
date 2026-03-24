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
  const [status, setStatus] = useState("applied");
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");

  const fetchApplications = async () => {
    try {
      const res = await fetch(
        `/api/applications?status=${statusFilter}&search=${search}`
      );
      const data = await res.json();

if (Array.isArray(data)) {
  setApplications(data);
} else {
  setApplications([]);
}
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [statusFilter, search]);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    try {
      setLoading(true);

      await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ company, role, status }),
      });

      setCompany("");
      setRole("");
      setStatus("Applied");

      await fetchApplications();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(id: string, newStatus: string) {
    try {
      await fetch("/api/applications", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status: newStatus }),
      });

      await fetchApplications();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete(id: string) {
    try {
      await fetch("/api/applications", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      await fetchApplications();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <main className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="mb-4 flex gap-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="p-2 text-black"
        >
          <option value="">All</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
        </select>

        <input
          type="text"
          placeholder="Search company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 text-black"
        />
      </div>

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
          <option value="applied">Applied</option>
<option value="interview">Interview</option>
<option value="offer">Offer</option>
        </select>

        <button
          disabled={loading}
          className="bg-blue-500 px-4 py-2 rounded"
        >
          {loading ? "Adding..." : "Add Application"}
        </button>
      </form>

      <div className="space-y-2">
        {Array.isArray(applications) &&
  applications.map((app) => (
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
              <option value="applied">Applied</option>
<option value="interview">Interview</option>
<option value="offer">Offer</option>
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