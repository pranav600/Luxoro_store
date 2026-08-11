import express from "express";
import User from "../models/user.js";
import { verifyToken, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

/**
 * GET /api/users/profile
 * Returns the authenticated user's own profile.
 * Requires: valid JWT token.
 */
router.get("/profile", verifyToken, (req, res) => {
  // req.user is set by verifyToken (full DB user, password excluded)
  res.status(200).json(req.user);
});

/**
 * GET /api/users/stats/overview
 * Admin dashboard user statistics.
 * Requires: admin token.
 */
router.get("/stats/overview", verifyToken, requireAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const usersWithPhone = await User.countDocuments({ phone: { $exists: true, $ne: "" } });
    const usersWithImage = await User.countDocuments({ image: { $exists: true, $ne: "" } });

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentUsers = await User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });

    res.status(200).json({ totalUsers, usersWithPhone, usersWithImage, recentUsers });
  } catch (error) {
    console.error("Error fetching user stats:", error.message);
    res.status(500).json({ message: "Server error while fetching user stats" });
  }
});

/**
 * GET /api/users
 * Returns all users. Admin only.
 * Requires: admin token.
 */
router.get("/", verifyToken, requireAdmin, async (req, res) => {
  try {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error.message);
    res.status(500).json({ message: "Server error while fetching users" });
  }
});

/**
 * GET /api/users/:id
 * Returns a user by ID. Admin only.
 * Requires: admin token.
 */
router.get("/:id", verifyToken, requireAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching user:", error.message);
    res.status(500).json({ message: "Server error while fetching user" });
  }
});

/**
 * DELETE /api/users/:id
 * Deletes a user by ID. Admin only.
 * Requires: admin token.
 */
router.delete("/:id", verifyToken, requireAdmin, async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error.message);
    res.status(500).json({ message: "Server error while deleting user" });
  }
});

export default router;
