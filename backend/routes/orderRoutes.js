import express from "express";
import { requireAdmin } from "../middleware/auth.js";
import {
  getAllOrders,
  getUserOrders,
  getOrdersByUserId,
  getOrderById,
  createOrder,
  updateOrderStatus,
} from "../controllers/orderController.js";

const router = express.Router();

// Note: verifyToken is applied at the app level in server.js via
// app.use("/api/orders", verifyToken, orderRoutes)
// All routes here are already authenticated — req.user is the full DB user.

router.get("/all", requireAdmin, getAllOrders);         // Admin: all orders
router.get("/user/:userId", requireAdmin, getOrdersByUserId); // Admin: orders by user
router.get("/", getUserOrders);                         // User: own orders
router.get("/:id", getOrderById);                       // User/Admin: single order
router.post("/", createOrder);                          // User: create order
router.patch("/:id/status", requireAdmin, updateOrderStatus); // Admin: update status

export default router;