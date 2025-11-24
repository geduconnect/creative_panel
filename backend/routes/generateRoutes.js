// backend/routes/generate.routes.js
import express from "express";
import multer from "multer";
import {
  generateFromExcel,
  generateFromDB,
  downloadZip,
  downloadTemplate,
} from "../controllers/generateController.js";
import { auth } from "../middleware/authmiddleware.js";
import { allowRole } from "../middleware/requireRole.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Authenticated: only cro or admin can generate
router.post("/", auth, allowRole(["cro","admin"]), upload.single("file"), generateFromExcel);

// Generate from DB (protected)
router.post("/from-db", auth, allowRole(["cro","admin"]), generateFromDB);

// Download ZIP (protected)
router.get("/download", auth, allowRole(["cro","admin"]), downloadZip);

// Download an input template (excel/csv) - public or auth as you want
router.get("/template/:type", auth, allowRole(["cro","admin"]), downloadTemplate);

export default router;
