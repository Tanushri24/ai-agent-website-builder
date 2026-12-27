import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function Preview() {
  const { id } = useParams();
  const [html, setHtml] = useState("");
  const [message, setMessage] = useState("Loading website…");

  useEffect(() => {
    api.get("/projects")
      .then(({ data }) => {
        const project = data.find((p) => p._id === id);
        if (project) setHtml(project.html);
        else setMessage("Website not found.");
      })
      .catch(() => setMessage("Couldn't load it. Log in and check the server."));
  }, [id]);

  if (!html) return <p className="p-6">{message}</p>;

  return (
    <iframe title="Website" sandbox="allow-scripts" srcDoc={html}
      className="fixed inset-0 h-full w-full border-0 bg-white" />
  );
}