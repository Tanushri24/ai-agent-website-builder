import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import ThemeToggle from "../components/ThemeToggle";

export default function Auth({ mode }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post(`/auth/${mode}`, form);
      localStorage.setItem("token", data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Can't reach the server.");
      setBusy(false);
    }
  };

  const field = (label, name, type, extra = {}) => (
    <label className="block text-sm font-bold">
      {label}
      <input className="field mt-1 font-normal" name={name} type={type} value={form[name]} required
        onChange={(e) => setForm({ ...form, [name]: e.target.value })} {...extra} />
    </label>
  );

  return (
    <div className="flex min-h-dvh flex-col p-4">
      <div className="flex items-center justify-between">
        <Link to="/" className="font-display text-lg font-extrabold">AI Website Builder</Link>
        <ThemeToggle />
      </div>
      <form onSubmit={submit} className="card pop m-auto w-full max-w-md space-y-4 sm:!p-8">
        <h1 className="font-display text-3xl font-extrabold">{isRegister ? "Start building" : "Welcome back"}</h1>
        {isRegister && field("Name", "name", "text", { autoComplete: "name" })}
        {field("Email", "email", "email", { autoComplete: "email" })}
        {field("Password", "password", show ? "text" : "password", { minLength: 8, autoComplete: isRegister ? "new-password" : "current-password" })}
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={show} onChange={() => setShow(!show)} /> Show password
        </label>
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? "Please wait…" : isRegister ? "Create account" : "Log in"}</button>
        <p className="text-center text-sm text-muted">
          {isRegister ? "Already have an account? " : "New here? "}
          <Link className="font-bold text-accent underline" to={isRegister ? "/login" : "/register"}>
            {isRegister ? "Log in" : "Create an account"}
          </Link>
        </p>
      </form>
    </div>
  );
}