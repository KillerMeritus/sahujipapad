export const orderStatuses = ["PLACED", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];
export const money = value => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR"
}).format(value);
export const date = value => new Date(value).toLocaleDateString("en-IN");
export const label = value => value.toLowerCase().replaceAll("_", " ").replace(/^./, c => c.toUpperCase());
export const errorMessage = error => error.response?.data?.message || error.message || "Request failed";
export const button = "rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium hover:bg-stone-100 disabled:opacity-50";
export const primary = "rounded-lg bg-[#173b24] px-4 py-2 text-sm font-semibold text-white hover:bg-green-900 disabled:opacity-50";
export const input = "w-full rounded-lg border border-stone-300 bg-white px-3 py-2";
export const cell = "px-4 py-3 align-top";
