// backend/routes/auth.routes.js
import express from "express";
import { login, logout, profile } from "../controllers/authController.js";
import { auth } from "../middleware/authmiddleware.js";
const router = express.Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/me", auth, (req, res) => {
  return res.json(req.user); // role, id, name, email
});
router.get("/profile", auth, profile); // ⬅ protected

export default router;
