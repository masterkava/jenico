import { sqliteTable, text, integer, index } from "drizzle-orm/sqlite-core";

// All timestamps are stored as milliseconds since the epoch.
// All money values are whole rupees, including GST.

export const categories = sqliteTable("categories", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  hi: text("hi").notNull().default(""),
  tint: text("tint").notNull(),
  ink: text("ink").notNull(),
  blurb: text("blurb").notNull().default(""),
  sort: integer("sort").notNull().default(0),
});

export const products = sqliteTable(
  "products",
  {
    id: text("id").primaryKey(), // SKU, e.g. JM101
    name: text("name").notNull(),
    cat: text("cat").notNull().references(() => categories.id),
    art: text("art").notNull().default("box"), // drawing key, stands in for photos
    mrp: integer("mrp").notNull(),
    price: integer("price").notNull(), // retail
    ws: integer("ws").notNull(), // wholesale per piece
    moq: integer("moq").notNull(), // reseller minimum quantity
    stock: integer("stock").notNull().default(0),
    tags: text("tags", { mode: "json" }).$type<string[]>().notNull().default([]),
    desc: text("desc").notNull().default(""),
    features: text("features", { mode: "json" }).$type<string[]>().notNull().default([]),
    active: integer("active", { mode: "boolean" }).notNull().default(true),
    sort: integer("sort").notNull().default(0),
    updatedAt: integer("updated_at").notNull(),
  },
  (t) => [index("products_cat_idx").on(t.cat)],
);

export type Biz = { owner?: string; name: string; type?: string; city?: string; pin?: string; gst?: string; vol?: string };
export type Address = { name: string; pin: string; line: string; city: string; state: string; gst?: string };
export type CartLine = { id: string; q: number };

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  phone: text("phone").notNull().unique(), // 10 digits, no +91
  name: text("name").notNull().default(""),
  role: text("role", { enum: ["customer", "pending", "reseller"] }).notNull().default("customer"),
  biz: text("biz", { mode: "json" }).$type<Biz | null>(),
  addr: text("addr", { mode: "json" }).$type<Address | null>(),
  cart: text("cart", { mode: "json" }).$type<CartLine[]>().notNull().default([]),
  createdAt: integer("created_at").notNull(),
});

export const sessions = sqliteTable("sessions", {
  token: text("token").primaryKey(),
  kind: text("kind", { enum: ["customer", "admin"] }).notNull(),
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }),
  expiresAt: integer("expires_at").notNull(),
});

// Mock OTP: the code is always MOCK_OTP_CODE, but the flow (request, expiry, attempts) is real.
export const otpRequests = sqliteTable("otp_requests", {
  phone: text("phone").primaryKey(),
  code: text("code").notNull(),
  expiresAt: integer("expires_at").notNull(),
  attempts: integer("attempts").notNull().default(0),
});

export const orders = sqliteTable(
  "orders",
  {
    id: text("id").primaryKey(), // e.g. JM-48210
    createdAt: integer("created_at").notNull(),
    userId: integer("user_id").references(() => users.id, { onDelete: "set null" }),
    phone: text("phone").notNull(),
    name: text("name").notNull(),
    city: text("city").notNull().default(""),
    isReseller: integer("is_reseller", { mode: "boolean" }).notNull().default(false),
    count: integer("count").notNull(),
    subtotal: integer("subtotal").notNull(),
    shipping: integer("shipping").notNull().default(0),
    extra: integer("extra").notNull().default(0), // express and cash-on-delivery charges
    total: integer("total").notNull(),
    stage: integer("stage").notNull().default(0), // 0 placed, 1 packed, 2 shipped, 3 delivered
    payMethod: text("pay_method").notNull(), // upi, card, cod, bank
    payLabel: text("pay_label").notNull(),
    paymentRef: text("payment_ref"), // mock payment reference
    deliv: text("deliv").notNull().default("std"), // std, express, pickup
    gstInvoice: integer("gst_invoice", { mode: "boolean" }).notNull().default(false),
    address: text("address", { mode: "json" }).$type<Address | null>(),
    seed: integer("seed", { mode: "boolean" }).notNull().default(false),
  },
  (t) => [index("orders_user_idx").on(t.userId), index("orders_phone_idx").on(t.phone)],
);

export const orderItems = sqliteTable("order_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  orderId: text("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
  productId: text("product_id").notNull(),
  name: text("name").notNull(),
  qty: integer("qty").notNull(),
  unitPrice: integer("unit_price").notNull(),
});

export const resellerApplications = sqliteTable("reseller_applications", {
  id: text("id").primaryKey(), // e.g. A-301
  createdAt: integer("created_at").notNull(),
  phone: text("phone").notNull(),
  owner: text("owner").notNull(),
  name: text("name").notNull(),
  type: text("type").notNull().default(""),
  city: text("city").notNull().default(""),
  pin: text("pin").notNull().default(""),
  gst: text("gst").notNull().default(""),
  vol: text("vol").notNull().default(""),
  status: text("status", { enum: ["pending", "approved", "rejected"] }).notNull().default("pending"),
});

export const activityLog = sqliteTable("activity_log", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  createdAt: integer("created_at").notNull(),
  message: text("message").notNull(),
});
