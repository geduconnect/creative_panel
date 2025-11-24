// backend/routes/admin.routes.js
import express from "express";
import { allowRole } from "../middleware/requireRole.js";
import { getAllCreatives, updateCreativeStatus } from "../controllers/adminCreativeController.js";
import { auth } from "../middleware/authmiddleware.js";

const router = express.Router();
router.use(auth);
router.use(allowRole(["admin"]));

router.get("/creatives", getAllCreatives); // /admin/creatives
router.put("/creatives/:id", updateCreativeStatus);

export default router;
