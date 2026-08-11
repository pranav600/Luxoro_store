import express from "express";
import {
  getCart,
  saveCart,
  clearCart,
  addItem,
  removeItem,
} from "../controllers/cartController.js";

const router = express.Router();

// Note: verifyToken is applied at the app level in server.js via
// app.use("/api/cart", verifyToken, cartRoutes)
// All routes here are already authenticated — req.user is the full DB user.

router.get("/", getCart);
router.post("/", saveCart);
router.delete("/", clearCart);
router.post("/add", addItem);
router.delete("/item/:productId", removeItem);

export default router;
