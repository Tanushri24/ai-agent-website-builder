import { Router } from "express";
import protect from "../middleware/auth.js";
import { createProject, listProjects, deleteProject, editProject, undoEdit } from "../controllers/projectController.js";

const router = Router();
router.use(protect);
router.route("/").get(listProjects).post(createProject);
router.route("/:id").put(editProject).delete(deleteProject);
router.post("/:id/undo", undoEdit);

export default router;