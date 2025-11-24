// backend/routes/user.routes.js
import express from "express";
import { auth } from "../middleware/authmiddleware.js";
import { allowRole } from "../middleware/requireRole.js";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/usercontroller.js";

const router = express.Router();

router.use(auth); // require auth cookie
router.use(allowRole(["admin"]));

router.get("/", getUsers);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
