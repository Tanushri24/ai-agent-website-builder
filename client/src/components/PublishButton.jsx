import { useState } from "react";
import { Globe } from "lucide-react";
import api from "../services/api";

export default function PublishButton({ project, onChange }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const link = `${window.location.origin}/site/${project._id}`;

  const toggle = async () => {
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post(`/publish/${project._id}`);
      onChange(data);
    } catch {
      setError("Couldn't update publishing. Try again.");
    }
    setBusy(false);
  };

  return (
    <div className="mb-3">
      <button className="btn-ghost" onClick={toggle} disabled={busy}>
        <Globe size={18} /> {project.isPublic ? "Unpublish" : "Publish"}
      </button>
      {project.isPublic && (
        <a className="ml-3 break-all text-accent underline" href={link} target="_blank" rel="noreferrer">{link}</a>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}
    </div>
  );
}