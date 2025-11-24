// backend/routes/creative.routes.js
import express from "express";
import { allowRole } from "../middleware/requireRole.js";
import { addCreative, getMyCreatives } from "../controllers/creativecontroller.js";
import { auth } from "../middleware/authmiddleware.js";

const router = express.Router();

router.use(auth);
router.use(allowRole(["cro"]));

router.post("/", addCreative);
router.get("/mine", getMyCreatives);

export default router;
