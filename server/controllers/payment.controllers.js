import mongoose from "mongoose";
import Order from "../model/order.model.js";
import { finalizeCapturedPayment } from "../services/payment-finalization.service.js";
import {
    getRazorpayConfig,
    isRazorpayOrderId,
    isRazorpayPaymentId,
    matchesOrderPayment,
    razorpayClient,
    validSignature
} from "../services/razorpay.service.js";

export async function verifyPayment(req, res) {
    const config = getRazorpayConfig();
    if (!config) return res.status(503).json({ message: "Payments are temporarily unavailable" });

    const {
        orderId,
        razorpay_order_id: gatewayOrderId,
        razorpay_payment_id: paymentId,
        razorpay_signature: signature
    } = req.body ?? {};

    if (!isRazorpayOrderId(gatewayOrderId) || !isRazorpayPaymentId(paymentId) ||
        (orderId !== undefined && !mongoose.isObjectIdOrHexString(orderId))) {
        return res.status(400).json({ message: "Invalid payment identifiers" });
    }

    try {
        const order = await Order.findOne({
            ...(orderId !== undefined ? { _id: orderId } : {}),
            user: req.customer._id,
            razorpayOrderId: gatewayOrderId
        });
        if (!order) return res.status(404).json({ message: "Payment order not found" });
        if (!validSignature(`${order.razorpayOrderId}|${paymentId}`, signature, config.secret)) {
            return res.status(400).json({ message: "Payment signature could not be verified" });
        }

        const payment = await razorpayClient(config).payments.fetch(paymentId);
        if (payment.id !== paymentId || !matchesOrderPayment(order, payment, config.mode)) {
            return res.status(409).json({ message: "Payment details do not match the order" });
        }
        if (payment.status !== "captured") {
            return res.status(202).json({ success: false, pending: true });
        }

        const confirmed = await finalizeCapturedPayment(order._id, payment, config.mode);
        if (!confirmed) return res.status(409).json({ message: "Order payment could not be confirmed" });
        return res.json({ success: true, order: confirmed });
    } catch (error) {
        console.error("Payment verification failed", error.name, error.statusCode ?? "");
        return res.status(503).json({ message: "Payment confirmation is temporarily unavailable" });
    }
}

export async function handleRazorpayWebhook(req, res) {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const config = getRazorpayConfig();
    if (!secret || !config) return res.sendStatus(503);
    if (!Buffer.isBuffer(req.body) ||
        !validSignature(req.body, req.get("X-Razorpay-Signature"), secret)) {
        return res.sendStatus(401);
    }

    let event;
    try {
        event = JSON.parse(req.body.toString("utf8"));
    } catch {
        return res.sendStatus(400);
    }
    if (event?.event !== "payment.captured") return res.sendStatus(204);
    const entity = event.payload?.payment?.entity;
    if (!isRazorpayOrderId(entity?.order_id) || !isRazorpayPaymentId(entity?.id)) {
        return res.sendStatus(400);
    }

    try {
        const order = await Order.findOne({ razorpayOrderId: entity.order_id });
        if (!order) return res.sendStatus(204);
        if (order.paymentVerifiedAt && order.razorpayPaymentId === entity.id) {
            return res.sendStatus(204);
        }

        // Query the configured account again to confirm the current capture state and mode.
        const payment = await razorpayClient(config).payments.fetch(entity.id);
        if (payment.id !== entity.id || !matchesOrderPayment(order, payment, config.mode)) {
            console.error("Razorpay webhook payment does not match order", order.id);
            return res.sendStatus(422);
        }
        if (payment.status === "refunded") return res.sendStatus(204);
        if (payment.status !== "captured") return res.sendStatus(503);

        const confirmed = await finalizeCapturedPayment(order._id, payment, config.mode);
        return res.sendStatus(confirmed ? 204 : 409);
    } catch (error) {
        console.error("Razorpay webhook processing failed", error.name, error.statusCode ?? "");
        return res.sendStatus(503);
    }
}
