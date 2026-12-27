import { useState } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";
import api from "../services/api";

export default function ProjectItem({ project, onOpen, onRemove, onChange }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const name = project.title || project.prompt;

  const start = () => {
    setTitle(project.title || "");
    setError("");
    setEditing(true);
  };

  const save = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.patch(`/projects/${project._id}/title`, { title });
      if (data.title !== title.trim().slice(0, 60)) {
        setError("Name was not saved. Check the title field in Project.js.");
        return;
      }
      onChange(data);
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || `Rename failed (${err.response?.status || "no server"})`);
    }
  };

  return (
    <li className="rounded-lg border border-line p-1">
      {editing ? (
        <form onSubmit={save} className="flex items-center gap-1">
          <input className="field min-w-0 !py-1.5 text-sm" value={title} maxLength={60} autoFocus required
            onChange={(e) => setTitle(e.target.value)} aria-label="Website name" />
          <button className="p-2" aria-label="Save name"><Check size={16} /></button>
          <button type="button" className="p-2" onClick={() => setEditing(false)} aria-label="Cancel"><X size={16} /></button>
        </form>
      ) : (
        <div className="flex items-center gap-1">
          <button onClick={() => onOpen(project)} className="min-w-0 flex-1 truncate p-2 text-left text-sm">{name}</button>
          <button onClick={start} className="p-2 text-muted" aria-label={`Rename ${name}`}><Pencil size={16} /></button>
          <button onClick={() => onRemove(project)} className="p-2 text-muted hover:text-danger" aria-label={`Delete ${name}`}><Trash2 size={16} /></button>
        </div>
      )}
      {error && <p role="alert" className="p-1 text-xs text-danger">{error}</p>}
    </li>
  );
}