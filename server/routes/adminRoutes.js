import { Router } from "express";
import protect from "../middleware/auth.js";
import User from "../models/User.js";
import Project from "../models/Project.js";

const router = Router();

router.use(protect, (req, res, next) =>
  req.role === "admin" ? next() : res.status(403).json({ message: "Admins only" })
);

router.get("/users", async (req, res) => {
  const [users, counts] = await Promise.all([
    User.find().select("-password").sort({ createdAt: -1 }).lean(),
    Project.aggregate([{ $group: { _id: "$owner", total: { $sum: 1 } } }]),
  ]);
  const totals = new Map(counts.map((c) => [String(c._id), c.total]));
  res.json(users.map((u) => ({ ...u, projects: totals.get(String(u._id)) || 0 })));
});

// Admin accounts can't be blocked or deleted here
const findUser = (id) => User.findOne({ _id: id, role: { $ne: "admin" } });

router.patch("/users/:id/block", async (req, res) => {
  const user = await findUser(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  user.blocked = !user.blocked;
  await user.save();
  if (user.blocked) await Project.updateMany({ owner: user._id }, { isPublic: false });
  res.json({ blocked: user.blocked });
});

router.delete("/users/:id", async (req, res) => {
  const user = await findUser(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  await Project.deleteMany({ owner: user._id });
  await user.deleteOne();
  res.status(204).end();
});

export default router;