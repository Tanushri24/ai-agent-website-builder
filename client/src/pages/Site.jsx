import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function Site() {
  const { id } = useParams();
  const [html, setHtml] = useState("");
  const [message, setMessage] = useState("Loading website…");

  useEffect(() => {
    api.get(`/publish/${id}`)
      .then(({ data }) => setHtml(data.html))
      .catch(() => setMessage("This website is not available."));
  }, [id]);

  if (!html) return <p className="p-6">{message}</p>;

  return (
    <iframe title="Published website" sandbox="allow-scripts" srcDoc={html}
      className="fixed inset-0 h-full w-full border-0 bg-white" />
  );
}