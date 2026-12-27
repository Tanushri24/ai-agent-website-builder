import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const sendUser = (res, status, user) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.status(status).json({ token, user: { id: user._id, name: user.name, email: user.email } });
};

export const register = async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (!name || typeof email !== "string" || typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ message: "Name, email and a password of 8+ characters are required" });
  }
  if (await User.findOne({ email: email.trim().toLowerCase() })) {
    return res.status(409).json({ message: "Email already registered" });
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  sendUser(res, 201, user);
};

export const login = async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Email and password are required" });
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  if (user.blocked) return res.status(403).json({ message: "Your account is blocked" });
  sendUser(res, 200, user);
};