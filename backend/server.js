import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import creativeRoutes from "./routes/creativeRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import generateRoutes from "./routes/generateRoutes.js";
import croRoutes from "./routes/croRoutes.js";


const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());       // ⬅ REQUIRED
app.use(cookieParser());   
app.use("/generated", express.static(path.join(__dirname, "generated")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin/users", userRoutes);
app.use("/api/creative", creativeRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/generate", generateRoutes);
app.use("/api/cro", croRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
