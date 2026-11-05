import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
    createPaymentOrder,
    verifyPayment,
    getUserOrders,
    getOrderById,
    checkDeliveryServiceability,
    getOrderTracking,
    dispatchOrderToShiprocket,
    handleShiprocketWebhook
} from "../controllers/order.controllers.js";

const orderRoutes = express.Router();

// Delivery & Pincode Serviceability Check (Publicly accessible during checkout/browsing)
orderRoutes.get("/delivery/check-serviceability", checkDeliveryServiceability);

// Shiprocket Webhook (Shiprocket sends automated event notifications)
orderRoutes.post("/shiprocket/webhook", handleShiprocketWebhook);

// POST /orders/create-payment-order
orderRoutes.post("/create-payment-order", authMiddleware, createPaymentOrder);

// Also map POST /orders directly to createPaymentOrder for compatibility
orderRoutes.post("/", authMiddleware, createPaymentOrder);

// POST /orders/verify-payment
orderRoutes.post("/verify-payment", authMiddleware, verifyPayment);

// GET /orders - List authenticated customer orders
orderRoutes.get("/", authMiddleware, getUserOrders);

// GET /orders/:id/track - Real-time Shiprocket shipment tracking
orderRoutes.get("/:id/track", authMiddleware, getOrderTracking);

// POST /orders/:id/dispatch-shiprocket - Manual or automated dispatch trigger
orderRoutes.post("/:id/dispatch-shiprocket", authMiddleware, dispatchOrderToShiprocket);

// GET /orders/:id - Get single order details
orderRoutes.get("/:id", authMiddleware, getOrderById);

export default orderRoutes;
