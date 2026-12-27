import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("Loading…");

  const load = useCallback(() => {
    api.get("/admin/users")
      .then(({ data }) => { setUsers(data); setMessage(""); })
      .catch((err) => setMessage(err.response?.data?.message || "Can't reach the server."));
  }, []);

  useEffect(load, [load]);

  const run = async (request) => {
    try {
      await request();
      load();
    } catch {
      setMessage("That action failed. Try again.");
    }
  };

  const remove = (u) => {
    if (window.confirm(`Delete ${u.email} and all their websites?`)) {
      run(() => api.delete(`/admin/users/${u._id}`));
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Link to="/" className="text-accent underline">Back to dashboard</Link>
      <h1 className="mt-3 font-display text-3xl font-bold">Users ({users.length})</h1>
      {message && <p role="status" className="mt-3 text-muted">{message}</p>}
      <ul className="mt-6 space-y-2">
        {users.map((u) => (
          <li key={u._id} className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-4 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1 break-words">
              <p className="font-semibold">{u.name} {u.role === "admin" && "(admin)"}</p>
              <p className="text-sm text-muted">{u.email} · {u.projects} websites{u.blocked && " · Blocked"}</p>
            </div>
            {u.role !== "admin" && (
              <div className="flex gap-2">
                <button className="btn-ghost" onClick={() => run(() => api.patch(`/admin/users/${u._id}/block`))}>
                  {u.blocked ? "Unblock" : "Block"}
                </button>
                <button className="btn-ghost text-danger" onClick={() => remove(u)}>Delete</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}