import { createHmac, timingSafeEqual } from "node:crypto";
import Razorpay from "razorpay";

export const isRazorpayOrderId = value => typeof value === "string" &&
    /^order_[a-zA-Z0-9]+$/.test(value);

export const isRazorpayPaymentId = value => typeof value === "string" &&
    /^pay_[a-zA-Z0-9]+$/.test(value);

export function getRazorpayConfig() {
    const keyId = process.env.RAZORPAY_KEY_ID?.trim();
    const secret = process.env.RAZORPAY_KEY_SECRET?.trim();
    if (!keyId || !secret || !/^rzp_(test|live)_[a-zA-Z0-9]+$/.test(keyId)) return null;
    return { keyId, secret, mode: keyId.startsWith("rzp_live_") ? "live" : "test" };
}

export function razorpayClient({ keyId, secret }) {
    return new Razorpay({ key_id: keyId, key_secret: secret });
}

export function validSignature(message, signature, secret) {
    if (typeof signature !== "string" || !/^[a-fA-F0-9]{64}$/.test(signature) || !secret) {
        return false;
    }
    const expected = createHmac("sha256", secret).update(message).digest();
    return timingSafeEqual(expected, Buffer.from(signature, "hex"));
}

export function matchesOrderPayment(order, payment, mode) {
    return isRazorpayOrderId(order.razorpayOrderId) &&
        (!order.paymentMode || order.paymentMode === mode) &&
        isRazorpayPaymentId(payment.id) &&
        payment.order_id === order.razorpayOrderId &&
        payment.amount === Math.round(order.totalAmount * 100) &&
        payment.currency === "INR";
}
