import express from "express";
import { createOrder, getOrders, getOrderById, updateOrderStatus } from "../controller/orderController.js";
import { authMiddleware, buyerMiddleware, adminMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.post('/', authMiddleware, buyerMiddleware, createOrder);
router.get('/', authMiddleware, buyerMiddleware, getOrders);
router.get('/:id', authMiddleware, getOrderById);
router.put('/:id/status', authMiddleware, adminMiddleware, updateOrderStatus);

export default router;
