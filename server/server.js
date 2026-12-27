import dns from "node:dns";
import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import publishRoutes from "./routes/publishRoutes.js"; 

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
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