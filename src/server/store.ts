// Business logic behind the API routes: catalogue, orders, reseller applications and the admin log.
import crypto from "node:crypto";
import { asc, desc, eq, inArray } from "drizzle-orm";
import { getDb, schema as s } from "./db";
import { HttpError, str } from "./http";
import { COD_FEE, DELIVERY, EXPRESS_FEE, PAY_LABELS, PAY_METHODS, STAGES, shippingFor, unitPrice } from "./pricing";
import type { Address, CartLine } from "./db/schema";

type User = typeof s.users.$inferSelect;
type Product = typeof s.products.$inferSelect;
type Order = typeof s.orders.$inferSelect;
type Item = typeof s.orderItems.$inferSelect;

/* ---------- catalogue ---------- */

export function listCategories() {
  return getDb().select().from(s.categories).orderBy(asc(s.categories.sort)).all()
    .map(({ sort, ...c }) => c);
}

export function listProducts({ includeHidden = false } = {}) {
  const rows = getDb().select().from(s.products).orderBy(asc(s.products.sort), asc(s.products.id)).all();
  return rows.filter((p) => includeHidden || p.active).map(publicProduct);
}

const publicProduct = ({ sort, updatedAt, ...p }: Product) => p;

const EDITABLE = ["name", "cat", "art", "mrp", "price", "ws", "moq", "stock", "tags", "desc", "features", "active"] as const;
type Editable = (typeof EDITABLE)[number];
const LABEL: Record<string, string> = { name: "Name", cat: "Category", art: "Picture", mrp: "MRP", price: "Retail price", ws: "Wholesale price", moq: "Min qty", stock: "Stock", tags: "Labels", desc: "Description", features: "Features", active: "On store" };

// Keeps only known fields and checks their types. Throws a 400 with a readable message.
function cleanChanges(input: Record<string, unknown>) {
  const out: Partial<Record<Editable, unknown>> = {};
  for (const k of EDITABLE) {
    if (!(k in input)) continue;
    const v = input[k];
    if (["mrp", "price", "ws", "moq", "stock"].includes(k)) {
      const n = Number(v);
      if (!Number.isFinite(n) || n < 0 || (k !== "stock" && n < 1)) throw new HttpError(400, `${LABEL[k]} must be a positive number.`);
      out[k] = Math.round(n);
    } else if (k === "tags" || k === "features") {
      if (!Array.isArray(v)) throw new HttpError(400, `${LABEL[k]} must be a list.`);
      out[k] = v.map((x) => str(x, 300)).filter(Boolean);
    } else if (k === "active") out[k] = !!v;
    else out[k] = str(v, k === "desc" ? 1000 : 200);
  }
  return out as Partial<Pick<Product, Editable>>;
}

function checkProduct(p: Pick<Product, "name" | "cat" | "mrp" | "price" | "ws">, label = "") {
  const at = label ? `${label}: ` : "";
  if (!p.name) throw new HttpError(400, `${at}add a product name.`);
  if (!getDb().select().from(s.categories).where(eq(s.categories.id, p.cat)).get()) throw new HttpError(400, `${at}unknown category "${p.cat}".`);
  if (p.price > p.mrp) throw new HttpError(400, `${at}retail price can't be above MRP.`);
  if (p.ws >= p.price) throw new HttpError(400, `${at}wholesale price should be below the retail price.`);
}

export function log(message: string) {
  getDb().insert(s.activityLog).values({ createdAt: Date.now(), message }).run();
}

export function updateProduct(id: string, input: Record<string, unknown>, { logIt = true } = {}) {
  const db = getDb();
  const cur = db.select().from(s.products).where(eq(s.products.id, id)).get();
  if (!cur) throw new HttpError(404, `No product ${id}.`);
  const ch = cleanChanges(input);
  const changed = (Object.keys(ch) as Editable[]).filter((k) => JSON.stringify(cur[k]) !== JSON.stringify(ch[k]));
  if (!changed.length) return publicProduct(cur);
  const next = { ...cur, ...ch };
  checkProduct(next, id);
  db.update(s.products).set({ ...ch, updatedAt: Date.now() }).where(eq(s.products.id, id)).run();
  if (logIt) log(`${id}: ${changed.map((k) => LABEL[k]).join(", ").toLowerCase()} changed`);
  return publicProduct({ ...next, updatedAt: Date.now() });
}

export function nextProductId() {
  const ids = getDb().select({ id: s.products.id }).from(s.products).all().map((r) => +r.id.replace(/\D/g, "") || 0);
  return "JM" + (Math.max(100, ...ids) + 1);
}

export function createProduct(input: Record<string, unknown>) {
  const db = getDb();
  const id = (str(input.id, 20) || nextProductId()).toUpperCase();
  if (!/^[A-Z0-9-]{2,20}$/.test(id)) throw new HttpError(400, "Product code can only use letters, digits and dashes.");
  if (db.select().from(s.products).where(eq(s.products.id, id)).get()) throw new HttpError(409, `${id} already exists.`);
  const ch = cleanChanges(input);
  const p = { id, art: "box", tags: [], features: [], desc: "", active: true, stock: 0, moq: 6, ...ch } as Omit<Product, "sort" | "updatedAt">;
  if (!(p.mrp > 0 && p.price > 0 && p.ws > 0)) throw new HttpError(400, "Fill in MRP, retail and wholesale prices.");
  checkProduct(p, id);
  const sort = db.select({ n: s.products.sort }).from(s.products).orderBy(desc(s.products.sort)).limit(1).get()?.n ?? 0;
  db.insert(s.products).values({ ...p, sort: sort + 1, updatedAt: Date.now() }).run();
  log(`${id} ${p.name} added`);
  return publicProduct({ ...p, sort: sort + 1, updatedAt: Date.now() });
}

// Applies a reviewed spreadsheet in one transaction: either every row goes in or none do.
export function bulkUpdate(changes: Record<string, Record<string, unknown>>, adds: Record<string, unknown>[]) {
  const db = getDb();
  let n = 0;
  db.transaction(() => {
    for (const [id, ch] of Object.entries(changes || {})) { updateProduct(id, ch); n += Object.keys(ch).length; }
    for (const a of adds || []) { createProduct(a); n++; }
  });
  return n;
}

/* ---------- orders ---------- */

export function serializeOrder(o: Order, items: Item[]) {
  return {
    id: o.id, t: o.createdAt, phone: o.phone, name: o.name, city: o.city, res: o.isReseller,
    items: items.map((i) => i.productId), lines: items.map((i) => ({ id: i.productId, name: i.name, q: i.qty, unit: i.unitPrice })),
    count: o.count, subtotal: o.subtotal, shipping: o.shipping, extra: o.extra, total: o.total, stage: o.stage,
    pay: o.payMethod, payLabel: o.payLabel, paymentRef: o.paymentRef, deliv: o.deliv, gst: o.gstInvoice, seed: o.seed, address: o.address,
  };
}

function withItems(rows: Order[]) {
  if (!rows.length) return [];
  const items = getDb().select().from(s.orderItems).where(inArray(s.orderItems.orderId, rows.map((o) => o.id))).all();
  return rows.map((o) => serializeOrder(o, items.filter((i) => i.orderId === o.id)));
}

export function listOrders(filter?: { userId: number; phone: string }) {
  const db = getDb();
  const q = db.select().from(s.orders);
  const rows = filter
    ? q.where(eq(s.orders.userId, filter.userId)).orderBy(desc(s.orders.createdAt)).all()
    : q.orderBy(desc(s.orders.createdAt)).all();
  return withItems(rows);
}

export function advanceOrder(id: string, onlyForUser?: number) {
  const db = getDb();
  const o = db.select().from(s.orders).where(eq(s.orders.id, id)).get();
  if (!o || (onlyForUser !== undefined && o.userId !== onlyForUser)) throw new HttpError(404, `No order ${id}.`);
  if (o.stage >= 3) throw new HttpError(409, `${id} is already delivered.`);
  db.update(s.orders).set({ stage: o.stage + 1 }).where(eq(s.orders.id, id)).run();
  return { id, stage: o.stage + 1, label: STAGES[o.stage + 1] };
}

type PlaceInput = { lines?: CartLine[]; addr?: Partial<Address>; deliv?: string; pay?: string };

export function placeOrder(user: User, input: PlaceInput) {
  const db = getDb();
  const isRes = user.role === "reseller";
  const a = input.addr || {};
  const addr: Address = { name: str(a.name), pin: str(a.pin, 6), line: str(a.line, 300), city: str(a.city), state: str(a.state), gst: isRes ? str(a.gst, 15) : "" };
  if (!addr.name || !addr.line || !addr.city || !/^\d{6}$/.test(addr.pin)) throw new HttpError(400, "Fill in the address with a 6-digit pincode.");
  const deliv = (DELIVERY as readonly string[]).includes(input.deliv || "") ? input.deliv! : "std";
  const methods: readonly string[] = PAY_METHODS[isRes ? "reseller" : "customer"];
  const pay = input.pay || "";
  if (!methods.includes(pay)) throw new HttpError(400, "Choose a payment method.");

  const want = new Map<string, number>();
  for (const l of input.lines || []) { const q = Math.floor(Number(l?.q)); if (typeof l?.id === "string" && q > 0) want.set(l.id, (want.get(l.id) || 0) + q); }
  if (!want.size) throw new HttpError(400, "Your cart is empty.");

  return db.transaction((tx) => {
    const prods = tx.select().from(s.products).where(inArray(s.products.id, [...want.keys()])).all();
    const lines = [...want].map(([id, q]) => {
      const p = prods.find((x) => x.id === id);
      if (!p || !p.active) throw new HttpError(409, `${id} is no longer on sale. Remove it from your cart.`);
      if (p.stock < q) throw new HttpError(409, p.stock ? `Only ${p.stock} of ${p.name} left. Lower the quantity.` : `${p.name} just sold out. Remove it from your cart.`);
      return { p, q, unit: unitPrice(p, q, isRes) };
    });
    const subtotal = lines.reduce((t, l) => t + l.unit * l.q, 0);
    const shipping = shippingFor(subtotal, isRes, deliv);
    const extra = (deliv === "express" ? EXPRESS_FEE : 0) + (pay === "cod" ? COD_FEE : 0);
    const total = subtotal + shipping + extra;

    // Mock payment: UPI and card succeed at once; bank transfer and COD wait for the money.
    const paymentRef = pay === "upi" || pay === "card" ? "MOCKPAY-" + crypto.randomBytes(5).toString("hex").toUpperCase() : null;

    let id = "";
    do id = "JM-" + crypto.randomInt(10000, 100000);
    while (tx.select({ id: s.orders.id }).from(s.orders).where(eq(s.orders.id, id)).get());

    const order = {
      id, createdAt: Date.now(), userId: user.id, phone: user.phone,
      name: isRes && user.biz?.name ? user.biz.name : user.name || "Customer", city: addr.city, isReseller: isRes,
      count: lines.reduce((t, l) => t + l.q, 0), subtotal, shipping, extra, total, stage: 0,
      payMethod: pay, payLabel: PAY_LABELS[pay], paymentRef, deliv, gstInvoice: isRes, address: addr, seed: false,
    };
    tx.insert(s.orders).values(order).run();
    const items = lines.map((l) => ({ orderId: id, productId: l.p.id, name: l.p.name, qty: l.q, unitPrice: l.unit }));
    tx.insert(s.orderItems).values(items).run();
    for (const l of lines) tx.update(s.products).set({ stock: l.p.stock - l.q, updatedAt: Date.now() }).where(eq(s.products.id, l.p.id)).run();
    tx.update(s.users).set({ addr, cart: [] }).where(eq(s.users.id, user.id)).run();
    return serializeOrder(order as Order, items.map((i, n) => ({ ...i, id: n })));
  });
}

/* ---------- reseller applications ---------- */

export function listApplications() {
  return getDb().select().from(s.resellerApplications).orderBy(desc(s.resellerApplications.createdAt)).all()
    .map(({ createdAt, ...a }) => ({ ...a, t: createdAt }));
}

export function applyReseller(user: User, b: Record<string, unknown>) {
  const db = getDb();
  const biz = { owner: str(b.owner), name: str(b.name), type: str(b.type), city: str(b.city), pin: str(b.pin, 6), gst: str(b.gst, 15).toUpperCase(), vol: str(b.vol) };
  if (!biz.owner || !biz.name || !biz.city || !/^\d{6}$/.test(biz.pin)) throw new HttpError(400, "Fill in your name, business name, city and a 6-digit pincode.");
  db.transaction((tx) => {
    tx.delete(s.resellerApplications).where(eq(s.resellerApplications.phone, user.phone)).run();
    let id = "";
    do id = "A-" + crypto.randomInt(400, 1000);
    while (tx.select().from(s.resellerApplications).where(eq(s.resellerApplications.id, id)).get());
    tx.insert(s.resellerApplications).values({ id, createdAt: Date.now(), phone: user.phone, status: "pending", ...biz }).run();
    tx.update(s.users).set({ biz, role: "pending", name: user.name || biz.owner }).where(eq(s.users.id, user.id)).run();
  });
}

const ROLE_FOR = { approved: "reseller", pending: "pending", rejected: "customer" } as const;

export function setApplicationStatus(id: string, status: string) {
  if (!(status in ROLE_FOR)) throw new HttpError(400, "Status must be approved, pending or rejected.");
  const st = status as keyof typeof ROLE_FOR;
  const db = getDb();
  const a = db.select().from(s.resellerApplications).where(eq(s.resellerApplications.id, id)).get();
  if (!a) throw new HttpError(404, `No application ${id}.`);
  db.transaction((tx) => {
    tx.update(s.resellerApplications).set({ status: st }).where(eq(s.resellerApplications.id, id)).run();
    const biz = { owner: a.owner, name: a.name, type: a.type, city: a.city, pin: a.pin, gst: a.gst, vol: a.vol };
    const u = tx.select().from(s.users).where(eq(s.users.phone, a.phone)).get();
    // Approving someone who hasn't logged in yet creates their account, so wholesale prices show on first login.
    if (u) tx.update(s.users).set({ role: ROLE_FOR[st], biz: u.biz ?? biz }).where(eq(s.users.id, u.id)).run();
    else if (st === "approved") tx.insert(s.users).values({ phone: a.phone, name: a.owner, role: "reseller", biz, createdAt: Date.now() }).run();
  });
  if (st !== "pending") log(`${a.name} ${st === "approved" ? "approved as a reseller" : "declined"}`);
  return { ...a, status: st };
}

export function listLog() {
  return getDb().select().from(s.activityLog).orderBy(desc(s.activityLog.createdAt), desc(s.activityLog.id)).limit(30).all()
    .map((l) => ({ t: l.createdAt, m: l.message }));
}

/* ---------- shoppers ---------- */

export function publicUser(u: User | null) {
  if (!u) return null;
  return { phone: u.phone, name: u.name, role: u.role, biz: u.biz, addr: u.addr, cart: u.cart };
}
