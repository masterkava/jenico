// Fills an empty database with the prototype's dummy data:
// 8 categories, 50 products, two demo shoppers, 14 sample orders and 4 reseller applications.
import type { BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import * as s from "../db/schema";
import { SEED_CATEGORIES, SEED_PRODUCTS } from "./catalogue";
import { shippingFor, unitPrice } from "../pricing";

const DAY = 864e5;

export const DEMO_USERS = {
  customer: { phone: "9876543210", name: "Priya", role: "customer" as const, biz: null },
  reseller: { phone: "9820012345", name: "Ravi", role: "reseller" as const, biz: { owner: "Ravi", name: "Sai Gift Centre", gst: "", type: "Retail shop", city: "Thane", pin: "400601" } },
};

type DB = BetterSQLite3Database<typeof s>;

export function clearDatabase(db: DB) {
  db.transaction((tx) => {
    for (const t of [s.orderItems, s.orders, s.sessions, s.otpRequests, s.resellerApplications, s.activityLog, s.users, s.products, s.categories]) tx.delete(t).run();
  });
}

export function seedDatabase(db: DB, now = Date.now()) {
  db.transaction((tx) => {
    tx.insert(s.categories).values(SEED_CATEGORIES).run();
    tx.insert(s.products).values(SEED_PRODUCTS.map((p, i) => ({ ...p, sort: i, updatedAt: now }))).run();
    for (const u of Object.values(DEMO_USERS)) tx.insert(s.users).values({ ...u, createdAt: now - 30 * DAY }).run();

    const byId = Object.fromEntries(SEED_PRODUCTS.map((p) => [p.id, p]));
    const ppl: [string, string, string, boolean][] = [
      ["Neha Shah", "9820000101", "Mumbai", false], ["Sai Gift Centre", "9820012345", "Thane", true],
      ["Arjun Rao", "9930000102", "Pune", false], ["Kavya Stores", "9769000103", "Surat", true],
      ["Fatima Khan", "9870000104", "Mira Road", false], ["Rohit Jain", "9004000105", "Delhi", false],
      ["HomeKart Online", "8879000106", "Bengaluru", true], ["Meera Iyer", "9819000107", "Chennai", false],
    ];
    const picks = [["JM101:2", "JM302:3"], ["JM403:24", "JM104:24", "JM302:48"], ["JM201:1"], ["JM101:12", "JM601:6", "JM602:12"], ["JM701:1", "JM205:1"], ["JM403:2", "JM106:1"], ["JM203:24", "JM204:24", "JM205:12"], ["JM502:2", "JM501:1"], ["JM105:1", "JM204:1"], ["JM601:2"], ["JM702:6", "JM704:4"], ["JM301:2", "JM306:1"], ["JM101:6", "JM403:24"], ["JM406:1", "JM802:1"]];
    picks.forEach((it, i) => {
      const [name, phone, city, res] = ppl[i % ppl.length];
      const lines = it.map((x) => x.split(":")).map(([id, q]) => ({ p: byId[id], q: +q }));
      // The static prototype priced seeded reseller orders at wholesale once the minimum was met.
      const items = lines.map(({ p, q }) => ({ productId: p.id, name: p.name, qty: q, unitPrice: res && q >= p.moq ? p.ws : unitPrice(p, q, false) }));
      const subtotal = items.reduce((a, l) => a + l.unitPrice * l.qty, 0);
      const shipping = shippingFor(subtotal, res, "std");
      const id = "JM-" + (48210 - i * 7);
      const payMethod = res && i % 3 === 1 ? "bank" : i % 4 === 2 ? "cod" : "upi";
      tx.insert(s.orders).values({
        id, createdAt: now - Math.floor(i / 2) * DAY - i * 37e5, phone, name, city, isReseller: res,
        count: items.reduce((a, l) => a + l.qty, 0), subtotal, shipping, extra: 0, total: subtotal + shipping,
        stage: i < 3 ? 0 : i < 6 ? 1 : i < 9 ? 2 : 3, payMethod,
        payLabel: payMethod === "bank" ? "Awaiting bank transfer" : payMethod === "cod" ? "Cash on delivery" : "Paid by UPI",
        deliv: "std", gstInvoice: res, seed: true,
      }).run();
      tx.insert(s.orderItems).values(items.map((l) => ({ ...l, orderId: id }))).run();
    });

    tx.insert(s.resellerApplications).values([
      { id: "A-301", createdAt: now - 3 * 36e5, phone: "9833000201", owner: "Imran Shaikh", name: "Shaikh Novelty Store", type: "Retail shop", city: "Bhiwandi", pin: "421302", gst: "27ABCDE1234F1Z5", vol: "₹50,000 to ₹2 lakh", status: "pending" },
      { id: "A-302", createdAt: now - 20 * 36e5, phone: "9920000202", owner: "Pooja Desai", name: "Pooja's Picks", type: "Instagram or WhatsApp", city: "Ahmedabad", pin: "380015", gst: "", vol: "₹10,000 to ₹50,000", status: "pending" },
      { id: "A-303", createdAt: now - 2 * DAY, phone: "9004000203", owner: "Karan Mehta", name: "QuickDeals India", type: "Meesho, Amazon or Flipkart seller", city: "Jaipur", pin: "302001", gst: "08ABCDE5678G1Z2", vol: "Over ₹2 lakh", status: "pending" },
      { id: "A-298", createdAt: now - 5 * DAY, phone: "9820012345", owner: "Ravi", name: "Sai Gift Centre", type: "Retail shop", city: "Thane", pin: "400601", gst: "", vol: "₹10,000 to ₹50,000", status: "approved" },
    ]).run();
  });
}
