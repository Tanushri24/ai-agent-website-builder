import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";

const samples = [
  {
    name: "Bakery",
    idea: "A warm website for my bakery",
    title: "Baked before sunrise.",
    look: "bg-amber-100 text-amber-950",
    chip: "bg-amber-900",
  },
  {
    name: "Portfolio",
    idea: "A bold portfolio for a photographer",
    title: "Light, caught.",
    look: "bg-neutral-950 text-white",
    chip: "bg-white",
  },
  {
    name: "Yoga",
    idea: "A calm website for a yoga studio",
    title: "Slow down here.",
    look: "bg-emerald-100 text-emerald-950",
    chip: "bg-emerald-800",
  },
];

const features = [
  ["Describe it", "One sentence is enough to get a complete webpage."],
  ["Chat to change it", "Ask for new colors or sections, and undo any edit."],
  ["Take it with you", "Read the code, download it or publish a link."],
];

export default function Landing() {
  const [active, setActive] = useState(0);
  const [idea, setIdea] = useState("");
  const navigate = useNavigate();
  const sample = samples[active];

  const start = (e) => {
    e.preventDefault();
    localStorage.setItem("idea", idea || sample.idea);
    navigate("/register");
  };

  return (
    <div>
      <header className="sticky top-0 z-10 border-b border-line bg-white text-neutral-900 shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 p-4">
          <span className="font-display text-lg font-extrabold">
            AI Website Builder
          </span>
          <nav className="flex items-center gap-2">
            <ThemeToggle />
            <Link className="btn-ghost !bg-white !text-neutral-900" to="/login">
              Log in
            </Link>
            <Link className="btn hidden sm:inline-flex" to="/register">
              Sign up
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4">
        <section className="py-14 text-center sm:py-20">
          <h1 className="font-display text-[clamp(2.5rem,8vw,5.5rem)] font-extrabold leading-[1.02]">
            Your website starts
            <br />
            as a <span className="text-accent">sentence.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg text-muted">
            Type your idea, watch the AI build it, then change anything by
            asking.
          </p>

          <form
            onSubmit={start}
            className="card mx-auto mt-8 flex max-w-2xl flex-col gap-3 !p-3 sm:flex-row"
          >
            <input
              className="field"
              value={idea}
              maxLength={2000}
              onChange={(e) => setIdea(e.target.value)}
              aria-label="Your website idea"
              placeholder={sample.idea}
            />
            <button className="btn shrink-0">Build it</button>
          </form>

          <div className="mt-8 flex justify-center gap-2">
            {samples.map((s, i) => (
              <button
                key={s.name}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={i === active ? "btn" : "btn-ghost"}
              >
                {s.name}
              </button>
            ))}
          </div>

          <figure className="card mx-auto mt-6 max-w-4xl !p-3 text-left">
            <div
              key={sample.name}
              className={`pop min-h-72 rounded-lg p-6 sm:p-10 ${sample.look}`}
            >
              <p className="text-sm font-bold">{sample.name}</p>
              <p className="mt-8 max-w-md font-display text-4xl font-extrabold sm:text-5xl">
                {sample.title}
              </p>
              <div className={`mt-6 h-10 w-32 rounded-full ${sample.chip}`} />
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-16 rounded-lg bg-current opacity-10"
                  />
                ))}
              </div>
            </div>
            <figcaption className="pt-3 text-sm text-muted">
              Sample design
            </figcaption>
          </figure>
        </section>

        <section className="grid gap-6 py-10 md:grid-cols-3">
          {features.map(([title, text]) => (
            <article key={title} className="card">
              <h2 className="font-display text-2xl font-bold">{title}</h2>
              <p className="mt-3 text-muted">{text}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="mt-10 border-t-2 border-ink bg-surface p-6 text-center text-sm font-medium">
        AI Website Builder · Built with the MERN stack
      </footer>
    </div>
  );
}
