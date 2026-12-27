import Project from "../models/Project.js";
import { generateWebsite, editWebsite } from "../services/aiService.js";

const readText = (value) => (typeof value === "string" ? value.trim() : "");

const aiFailed = (res, error) => {
  console.error("AI request failed:", error.message);
  const message = error.status === 429
    ? "AI limit reached. Wait a while and try again."
    : "The AI request failed. Try again.";
  res.status(502).json({ message });
};

export const createProject = async (req, res) => {
  const prompt = readText(req.body?.prompt);
  if (!prompt || prompt.length > 2000) {
    return res.status(400).json({ message: "Enter a description of up to 2000 characters" });
  }
  try {
    const html = await generateWebsite(prompt);
    res.status(201).json(await Project.create({ owner: req.userId, prompt, html }));
  } catch (error) {
    aiFailed(res, error);
  }
};

export const editProject = async (req, res) => {
  const instruction = readText(req.body?.instruction);
  if (!instruction || instruction.length > 1000) {
    return res.status(400).json({ message: "Describe the change in up to 1000 characters" });
  }
  const project = await Project.findOne({ _id: req.params.id, owner: req.userId });
  if (!project) return res.status(404).json({ message: "Website not found" });

  try {
    const html = await editWebsite(project.html, instruction);
    project.history.push({ html: project.html, instruction });
    if (project.history.length > 10) project.history.shift();
    project.html = html;
    res.json(await project.save());
  } catch (error) {
    aiFailed(res, error);
  }
};

export const undoEdit = async (req, res) => {
  const project = await Project.findOne({ _id: req.params.id, owner: req.userId });
  if (!project?.history.length) return res.status(400).json({ message: "Nothing to undo" });
  project.html = project.history.pop().html;
  res.json(await project.save());
};

export const listProjects = async (req, res) => {
  res.json(await Project.find({ owner: req.userId }).sort({ createdAt: -1 }));
};

export const deleteProject = async (req, res) => {
  await Project.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  res.status(204).end();
};