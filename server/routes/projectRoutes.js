import { Router } from "express";
import protect from "../middleware/auth.js";
import { createProject, listProjects, deleteProject, editProject, undoEdit } from "../controllers/projectController.js";
import Project from  "../models/Project.js";

const router = Router();
router.use(protect);
router.route("/").get(listProjects).post(createProject);
router.route("/:id").put(editProject).delete(deleteProject);
router.post("/:id/undo", undoEdit);



router.patch("/:id/title", async (req, res) => {
  const title = String(req.body?.title || "").trim().slice(0, 60);
  if (!title) return res.status(400).json({ message: "Enter a name" });
  const project = await Project.findOneAndUpdate(
    { _id: req.params.id, owner: req.userId },
    { title },
    { returnDocument: "after" }
  );
  if (!project) return res.status(404).json({ message: "Website not found" });
  res.json(project);
});

export default router;