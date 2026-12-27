import { useState } from "react";
import { Send, Undo2 } from "lucide-react";
import api from "../services/api";

export default function ChatEditor({ project, onChange }) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const history = project.history || [];

  const run = async (request) => {
    setBusy(true);
    setError("");
    try {
      const { data } = await request();
      onChange(data);
      setText("");
    } catch (err) {
      setError(err.response?.data?.message || "Can't reach the server.");
    }
    setBusy(false);
  };

  const send = (e) => {
    e.preventDefault();
    run(() => api.put(`/projects/${project._id}`, { instruction: text }));
  };

  return (
    <section className="mt-4 border-t border-line pt-4">
      <h2 className="font-display font-bold">Chat with AI</h2>
      <ul className="my-3 max-h-60 space-y-2 overflow-auto text-sm">
        {history.length === 0 && <li className="text-muted">Ask for a change to get started.</li>}
        {history.map((h, i) => (
          <li key={i} className="ml-8 break-words rounded-2xl rounded-br-sm bg-accent/10 px-3 py-2">{h.instruction}</li>
        ))}
        {busy && <li className="animate-pulse text-muted">AI is updating your website…</li>}
      </ul>
      <form onSubmit={send}>
        <textarea className="field resize-none" rows={3} maxLength={1000} value={text}
          onChange={(e) => setText(e.target.value)} aria-label="Describe a change" placeholder="Make the header white" />
        <div className="mt-2 flex gap-2">
          <button className="btn flex-1" disabled={busy || !text.trim()}><Send size={18} /> Apply</button>
          <button type="button" className="btn-ghost" disabled={busy || !history.length}
            onClick={() => run(() => api.post(`/projects/${project._id}/undo`))}>
            <Undo2 size={18} /> Undo
          </button>
        </div>
      </form>
      {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}
    </section>
  );
}