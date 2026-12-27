import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
  const [type, token] = (req.headers.authorization || "").split(" ");
  if (type !== "Bearer" || !token) {
    return res.status(401).json({ message: "Not authorized" });
  }

  let id;
  try {
    id = jwt.verify(token, process.env.JWT_SECRET).id;
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  const user = await User.findById(id).select("role blocked");
  if (!user || user.blocked) {
    return res.status(401).json({ message: "Account is not available" });
  }
  req.userId = id;
  req.role = user.role;
  next();
};

export default protect;