import dns from "node:dns";
import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import publishRoutes from "./routes/publishRoutes.js"; 
import rateLimit from "express-rate-limit";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

app.set("trust proxy", 1);
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));

const limit = (max) => rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: max,
  message: { message: "Too many requests. Try again in 15 minutes." },
});
app.use(["/api/auth/login", "/api/auth/register"], limit(20));
app.use("/api/projects", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skip: (req) => !["POST", "PUT"].includes(req.method),
  message: { message: "AI limit reached. Try again in 15 minutes." },
}));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ message: "Server is running" });
});

const PORT = process.env.PORT || 8000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server on port ${PORT}`));
});

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes); 
app.use("/api/admin", adminRoutes); 
app.use("/api/publish", publishRoutes); 
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: "Something went wrong" });
});