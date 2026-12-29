import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FolderOpen, LogOut, Plus, Sparkles, Trash2, X } from "lucide-react";
import api from "../services/api";
import ThemeToggle from "../components/ThemeToggle";
import ProjectActions from "../components/ProjectActions";
import PublishButton from "../components/PublishButton";
import ChatEditor from "../components/ChatEditor";
import ProjectItem from "../components/ProjectItem";
import { templates } from "../templates";
const widths = { Desktop: "100%", Tablet: "768px", Mobile: "375px" };
const ideas = [
  "A portfolio for a photographer",
  "A landing page for a bakery",
  "A website for a yoga studio",
];

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [active, setActive] = useState(null);
  const [prompt, setPrompt] = useState(
    () => localStorage.getItem("idea") || "",
  );
  const [device, setDevice] = useState("Desktop");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([api.get("/auth/me"), api.get("/projects")])
      .then(([me, list]) => {
        setUser(me.data);
        setProjects(list.data);
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
        } else
          setError(
            "Can't load your workspace. Check that the server is running.",
          );
      });
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const update = (project) => {
    setActive((current) => (current?._id === project._id ? project : current));
    setProjects((list) =>
      list.map((p) => (p._id === project._id ? project : p)),
    );
  };

  const generate = async () => {
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/projects", { prompt });
      localStorage.removeItem("idea");
      setProjects((list) => [data, ...list]);
      setActive(data);
      setPrompt("");
    } catch (err) {
      setError(err.response?.data?.message || "Can't reach the server.");
    }
    setBusy(false);
  };

  const remove = async (project) => {
    if (!window.confirm("Delete this website? This can't be undone.")) return;
    try {
      await api.delete(`/projects/${project._id}`);
      setProjects((list) => list.filter((p) => p._id !== project._id));
      if (active?._id === project._id) setActive(null);
    } catch {
      setError("Couldn't delete that website. Try again.");
    }
  };

  if (!user)
    return (
      <p className="p-6 text-muted">{error || "Loading your workspace…"}</p>
    );

  const open = (project) => {
    setActive(project);
    setDrawer(false);
  };

  const shown = projects.filter((p) =>
    `${p.title || ""} ${p.prompt}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex min-h-dvh flex-col bg-bg lg:h-dvh">
      <header className="flex flex-wrap items-center gap-2 border-b border-line bg-white px-4 py-3 text-neutral-900">
        <button className="btn-ghost" onClick={() => setDrawer(true)}>
          <FolderOpen size={18} /> My websites
        </button>
        <button className="btn-ghost" onClick={() => setActive(null)}>
          <Plus size={18} /> New
        </button>
        <span className="mr-auto hidden font-display font-extrabold md:block">
          AI Website Builder
        </span>
        <div className="ml-auto flex gap-2">
          {user.role === "admin" && (
            <Link to="/admin" className="btn-ghost">
              Admin
            </Link>
          )}
          <ThemeToggle />
          <button onClick={logout} className="btn-ghost" aria-label="Log out">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {drawer && (
        <div
          className="fixed inset-0 z-20 bg-black/40"
          onClick={() => setDrawer(false)}
        >
          <aside
            className="pop h-full w-80 max-w-[85vw] overflow-auto bg-surface p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">My websites</h2>
              <button
                className="p-2"
                onClick={() => setDrawer(false)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>
            <input
              className="field mt-3"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search websites"
              placeholder="Search websites"
            />
            {projects.length === 0 && (
              <p className="mt-3 text-muted">Nothing yet.</p>
            )}
            <ul className="mt-3 space-y-2">
              {shown.map((p) => (
                <ProjectItem
                  key={p._id}
                  project={p}
                  onOpen={open}
                  onRemove={remove}
                  onChange={update}
                />
              ))}
            </ul>
          </aside>
        </div>
      )}

      <div className="grid flex-1 lg:min-h-0 lg:grid-cols-[380px_minmax(0,1fr)]">
        <aside className="min-w-0 overflow-auto border-b border-line bg-surface p-4 lg:border-b-0 lg:border-r">
          {error && (
            <p role="alert" className="mb-3 text-danger">
              {error}
            </p>
          )}
          {active ? (
            <>
              <p className="mb-4 line-clamp-2 break-words font-display font-bold">
                {active.prompt}
              </p>
              <ProjectActions key={active.updatedAt} project={active} />
              <PublishButton
                key={`publish-${active._id}`}
                project={active}
                onChange={update}
              />
              <ChatEditor key={active._id} project={active} onChange={update} />
            </>
          ) : (
            <>
              <h1 className="font-display text-2xl font-extrabold break-words">
                What will you build, {user.name}?
              </h1>
              <textarea
                className="field mt-4 resize-none"
                rows={7}
                maxLength={2000}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                aria-label="Describe your website"
                placeholder="Purpose, sections and colors of your website"
              />
              <button
                className="btn mt-4 w-full"
                onClick={generate}
                disabled={busy || !prompt.trim()}
              >
                <Sparkles size={18} className={busy ? "animate-spin" : ""} />
                {busy ? "Building your website…" : "Generate website"}
              </button>
              <h2 className="mt-6 text-sm font-bold text-muted">
                Start from a template
              </h2>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {templates.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setPrompt(t.prompt)}
                    className="btn-ghost !flex-col !py-4 text-sm"
                  >
                    <span className="text-2xl" aria-hidden="true">
                      {t.icon}
                    </span>
                    {t.name}
                  </button>
                ))}
              </div>
            </>
          )}
        </aside>

        <main className="flex min-h-[70vh] min-w-0 flex-col p-4 lg:min-h-0">
          <div className="mb-3 flex justify-center gap-2">
            {Object.keys(widths).map((name) => (
              <button
                key={name}
                aria-pressed={device === name}
                onClick={() => setDevice(name)}
                className={device === name ? "btn" : "btn-ghost"}
              >
                {name}
              </button>
            ))}
          </div>
          {active ? (
            <iframe
              title="Website preview"
              sandbox="allow-scripts"
              srcDoc={active.html}
              className="mx-auto min-h-0 max-w-full flex-1 rounded-xl border border-line bg-white shadow-xl"
              style={{ width: widths[device] }}
            />
          ) : (
            <div
              className="mx-auto flex max-w-full flex-1 items-center justify-center rounded-xl border-2 border-dashed border-line p-8 text-center text-muted"
              style={{ width: widths[device] }}
            >
              <p className={busy ? "animate-pulse" : ""}>
                {busy
                  ? "The AI is writing your website…"
                  : "Your website preview will appear here."}
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
