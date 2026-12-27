import { Router } from "express";
import { register, login } from "../controllers/authController.js";
import protect from "../middleware/auth.js";
import User from "../models/User.js";

const router = Router();
router.post("/register", register);
router.post("/login", login);


router.get("/me", protect, async (req, res) => {
  const user = await User.findById(req.userId).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});


export default router;

