export const FREE_DELIVERY_THRESHOLD = 499;

export function deliveryPricing(subtotal) {
  const subtotalPaise = Math.round(subtotal * 100);
  const deliveryFeePaise = subtotalPaise >= FREE_DELIVERY_THRESHOLD * 100 ? 0 : 6000;
  const totalPaise = subtotalPaise + deliveryFeePaise;
  return { deliveryCharges: deliveryFeePaise / 100, total: totalPaise / 100, totalPaise };
}
