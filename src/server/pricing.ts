// Pricing rules, shared by checkout and the seed data. The server is the source of truth:
// the browser shows the same numbers, but order totals are always recalculated here.

export type PricedProduct = { price: number; ws: number; moq: number };

export const CARTON_FACTOR = 0.93; // extra discount at 4x the reseller minimum
export const COD_FEE = 30;
export const EXPRESS_FEE = 79;

export function unitPrice(p: PricedProduct, qty: number, isReseller: boolean): number {
  if (isReseller && qty >= p.moq) return qty >= p.moq * 4 ? Math.round(p.ws * CARTON_FACTOR) : p.ws;
  return p.price;
}

export function shippingFor(subtotal: number, isReseller: boolean, deliv: string): number {
  if (deliv === "pickup") return 0;
  const freeAt = isReseller ? 5000 : 499;
  if (subtotal === 0 || subtotal >= freeAt) return 0;
  return isReseller ? 99 : 49;
}

export const PAY_METHODS = {
  customer: ["upi", "card", "cod"],
  reseller: ["upi", "bank", "card"],
} as const;

export const PAY_LABELS: Record<string, string> = {
  upi: "Paid by UPI",
  card: "Paid by card",
  cod: "Cash on delivery",
  bank: "Awaiting bank transfer",
};

export const DELIVERY = ["std", "express", "pickup"] as const;
export const STAGES = ["Placed", "Packed", "Shipped", "Delivered"];
