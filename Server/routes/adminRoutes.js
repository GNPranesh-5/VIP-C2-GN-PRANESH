import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import { getStats, getUsers, deleteUser, updateUserRole, toggleUserStatus } from "../controllers/adminController.js";

const router = express.Router();

router.get("/stats", protect, admin, getStats);
router.get("/users", protect, admin, getUsers);
router.delete("/users/:id", protect, admin, deleteUser);
router.put("/users/:id/role", protect, admin, updateUserRole);
router.put("/users/:id/status", protect, admin, toggleUserStatus);

export default router;
