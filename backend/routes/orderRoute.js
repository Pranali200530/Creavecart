import express from "express";
import authMiddleware from "../middleware/auth.js";
import {
  placeOrder,
  verifyOrder,
  userOrders,
  listOrders,
  updateStatus
} from "../controllers/orderController.js";

const orderRouter = express.Router();

// place order (needs user)
orderRouter.post("/place", authMiddleware, placeOrder);

// ✅ FIXED: verify ALSO needs user
orderRouter.post("/verify", authMiddleware, verifyOrder);

// user orders
orderRouter.post("/userorders", authMiddleware, userOrders);

// admin
orderRouter.get("/list", listOrders);
orderRouter.post("/status", updateStatus);

export default orderRouter;