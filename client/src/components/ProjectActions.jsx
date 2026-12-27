import { useState } from "react";
import { Code, Copy, Download, ExternalLink } from "lucide-react";

export default function ProjectActions({ project }) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(project.html);
      setCopied(project._id);
    } catch {
      setShowCode(true);
    }
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([project.html], { type: "text/html" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "website.html";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="mb-3">
      <div className="flex flex-wrap gap-2">
        <button className="btn-ghost" onClick={() => setShowCode(!showCode)}>
          <Code size={18} /> {showCode ? "Hide code" : "View code"}
        </button>
        <button className="btn-ghost" onClick={copy}>
          <Copy size={18} /> {copied === project._id ? "Copied" : "Copy code"}
        </button>
        <button className="btn-ghost" onClick={download}>
          <Download size={18} /> Download
        </button>
        <a className="btn-ghost" href={`/preview/${project._id}`} target="_blank" rel="noreferrer">
          <ExternalLink size={18} /> Open full screen
        </a>
      </div>
      {showCode && (
        <pre className="mt-3 max-h-96 overflow-auto rounded-lg border border-line bg-surface p-4 text-sm">
          <code>{project.html}</code>
        </pre>
      )}
    </div>
  );
}