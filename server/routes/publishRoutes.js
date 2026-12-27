import { Router } from "express";
import { isValidObjectId } from "mongoose";
import protect from "../middleware/auth.js";
import Project from "../models/Project.js";

const router = Router();

router.get("/:id", async (req, res) => {
  const project = isValidObjectId(req.params.id)
    && (await Project.findOne({ _id: req.params.id, isPublic: true }).select("html"));
  if (!project) return res.status(404).json({ message: "Website not found" });
  res.json({ html: project.html });
});

router.post("/:id", protect, async (req, res) => {
  const project = isValidObjectId(req.params.id)
    && (await Project.findOne({ _id: req.params.id, owner: req.userId }));
  if (!project) return res.status(404).json({ message: "Website not found" });
  project.isPublic = !project.isPublic;
  res.json(await project.save());
});

export default router;