// Catalogue, shopper, orders and admin data all come from the API (see src/app/api).
// Only UI preferences and a guest's cart are kept in this browser.
let C = [], P = [], byId = {};
function setCatalog(cats, prods) { C = cats; P = prods; byId = Object.fromEntries(P.map(p => [p.id, p])); }
const catOf = id => C.find(c => c.id === id);
const SP = () => P.filter(p => p.active !== false);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
const $ = id => document.getElementById(id);

/* ---------- sticker drawings ---------- */
const G = {
 chopper:'<path class="w" d="M14 30h36l-3 22a4 4 0 0 1-4 3H21a4 4 0 0 1-4-3z"/><rect class="a" x="11" y="23" width="42" height="8" rx="3"/><path d="M32 23v-8"/><circle class="w" cx="32" cy="11" r="4"/><path d="M24 42l16-4M24 48l16-4"/>',
 tray:'<rect class="w" x="8" y="18" width="48" height="30" rx="7"/><circle class="a" cx="22" cy="27" r="5"/><circle class="a" cx="42" cy="27" r="5"/><circle class="a" cx="22" cy="40" r="5"/><circle class="a" cx="42" cy="40" r="5"/>',
 mould:'<path class="w" d="M14 20h10l-5 30z"/><path class="w" d="M27 20h10l-5 30z"/><path class="w" d="M40 20h10l-5 30z"/><path d="M19 18V8M32 18V8M45 18V8"/><rect class="a" x="10" y="16" width="44" height="6" rx="3"/>',
 burner:'<circle class="w" cx="32" cy="34" r="20"/><circle class="a" cx="32" cy="34" r="7"/><path d="M32 14v13M32 41v13M12 34h13M39 34h13"/>',
 spray:'<path class="w" d="M22 26h18l3 6v20a4 4 0 0 1-4 4H23a4 4 0 0 1-4-4V32z"/><path class="a" d="M24 12h14v14H24z"/><path d="M38 16h8M45 11l4-3M45 21l4 3"/><rect class="a" x="23" y="38" width="16" height="9" rx="2"/>',
 peeler:'<path class="w" d="M28 34h8v18a4 4 0 0 1-8 0z"/><path d="M28 34L18 14M36 34l10-20"/><rect class="a" x="15" y="9" width="34" height="6" rx="3"/>',
 spatula:'<path class="a" d="M22 8h20v18a10 10 0 0 1-20 0z"/><path class="w" d="M29 34h6v22h-6z"/>',
 grater:'<path class="w" d="M18 16h28l4 34H14z"/><path d="M26 16v-6h12v6M22 26h4M30 26h4M38 26h4M22 34h4M30 34h4M38 34h4"/><rect class="a" x="11" y="48" width="42" height="8" rx="3"/>',
 bottle:'<path class="w" d="M26 12h12v6l5 6v30a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4V24l5-6z"/><rect class="a" x="25" y="6" width="14" height="7" rx="2"/><rect class="a" x="21" y="34" width="22" height="10"/>',
 box:'<rect class="w" x="8" y="22" width="48" height="30" rx="4"/><rect class="a" x="6" y="15" width="52" height="9" rx="3"/><path d="M24 24v28M40 24v28"/>',
 soapbox:'<rect class="w" x="10" y="26" width="44" height="22" rx="6"/><path class="a" d="M10 32a6 6 0 0 1 6-6h32a6 6 0 0 1 6 6z"/><path d="M20 40h24"/>',
 mop:'<path d="M46 6L30 40"/><ellipse class="a" cx="28" cy="44" rx="17" ry="7"/><path d="M15 49l-2 7M23 51l-1 7M32 51l1 7M41 49l2 7"/><rect class="w" x="40" y="4" width="10" height="8" rx="3" transform="rotate(22 45 8)"/>',
 brush:'<rect class="w" x="8" y="26" width="38" height="13" rx="4"/><path d="M13 39v12M19 39v12M25 39v12M31 39v12M37 39v12M42 39v12"/><path class="a" d="M45 30l13-11 3 4-13 11z"/>',
 squeegee:'<rect class="a" x="8" y="14" width="48" height="9" rx="3"/><path class="w" d="M28 23h8v32h-8z"/>',
 cloth:'<rect class="a" x="16" y="12" width="36" height="36" rx="5" transform="rotate(9 34 30)"/><rect class="w" x="12" y="18" width="36" height="36" rx="5"/><path d="M19 28h22M19 36h22M19 44h14"/>',
 mat:'<rect class="w" x="8" y="14" width="48" height="36" rx="9"/><circle class="a" cx="20" cy="26" r="3"/><circle class="a" cx="32" cy="26" r="3"/><circle class="a" cx="44" cy="26" r="3"/><circle class="a" cx="20" cy="38" r="3"/><circle class="a" cx="32" cy="38" r="3"/><circle class="a" cx="44" cy="38" r="3"/>',
 hook:'<rect class="w" x="22" y="8" width="20" height="22" rx="5"/><path d="M32 30v12a8 8 0 0 1-16 0v-4"/><circle class="a" cx="32" cy="19" r="4"/>',
 shelf:'<rect class="a" x="25" y="8" width="9" height="13" rx="2"/><path class="w" d="M10 21h44L32 34z"/><path class="w" d="M10 43h44L32 56z"/><path d="M10 21v22M54 21v22"/>',
 dispenser:'<rect class="w" x="14" y="10" width="36" height="22" rx="5"/><rect class="a" x="20" y="32" width="24" height="6" rx="2"/><path d="M22 38v14M32 38v16M42 38v12"/>',
 bag:'<path class="w" d="M10 24h44v26a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z"/><rect class="a" x="10" y="24" width="44" height="9"/><path d="M24 24v-6a8 8 0 0 1 16 0v6"/>',
 pouch:'<rect class="w" x="18" y="8" width="28" height="46" rx="6"/><rect class="a" x="18" y="8" width="28" height="8" rx="3"/><rect x="23" y="21" width="18" height="27" rx="2"/>',
 truck:'<rect class="a" x="8" y="20" width="30" height="22" rx="3"/><path class="w" d="M38 27h10l8 8v7H38z"/><circle class="w" cx="18" cy="46" r="6"/><circle class="w" cx="46" cy="46" r="6"/>',
 marker:'<rect class="w" x="13" y="18" width="10" height="34" rx="3"/><rect class="w" x="27" y="14" width="10" height="38" rx="3"/><rect class="w" x="41" y="20" width="10" height="32" rx="3"/><path class="a" d="M13 18h10v-6l-5-4-5 4zM27 14h10V8l-5-4-5 4zM41 20h10v-6l-5-4-5 4z"/>',
 toothbrush:'<path class="w" d="M29 27h7v29h-7z"/><rect class="a" x="23" y="6" width="19" height="21" rx="6"/><path d="M28 13h9M28 20h9"/>',
 bib:'<path class="w" d="M20 10a12 12 0 0 0 24 0h6v30a18 18 0 0 1-36 0V10z"/><path class="a" d="M18 40h28a14 14 0 0 1-28 0z"/>',
 bubble:'<circle class="w" cx="22" cy="22" r="12"/><circle class="a" cx="22" cy="22" r="6"/><path d="M22 34v22"/><circle class="w" cx="45" cy="16" r="7"/><circle class="w" cx="44" cy="36" r="5"/>',
 roller:'<rect class="a" x="12" y="10" width="40" height="16" rx="8"/><path d="M32 26v10"/><rect class="w" x="27" y="34" width="10" height="22" rx="5"/>',
 massager:'<path class="w" d="M12 36a20 20 0 0 1 40 0z"/><path class="a" d="M26 16h12v-6H26z"/><path d="M16 36v10M24 36v14M32 36v16M40 36v14M48 36v10"/>',
 ring:'<circle class="w" cx="23" cy="32" r="13"/><circle class="a" cx="41" cy="32" r="13"/><circle cx="23" cy="32" r="4"/><circle cx="41" cy="32" r="4"/>',
 belt:'<rect class="w" x="6" y="22" width="52" height="20" rx="4"/><rect class="a" x="24" y="22" width="16" height="20"/><path d="M12 27v10M18 27v10M46 27v10M52 27v10"/>',
 sleeve:'<path class="w" d="M20 8h18v24a10 10 0 0 0 10 10v12H26a12 12 0 0 1-12-12V14z"/><path class="a" d="M14 38h22a10 10 0 0 0 12 6v10H26a12 12 0 0 1-12-12z"/>',
 iron:'<path class="w" d="M8 44c0-14 10-22 26-22h18v22z"/><rect class="a" x="6" y="44" width="48" height="7" rx="3"/><path d="M26 22l4-10h18l3 10M14 14c2-3-2-5 0-8M20 14c2-3-2-5 0-8"/>',
 pump:'<rect class="w" x="18" y="24" width="28" height="32" rx="8"/><rect class="a" x="22" y="10" width="20" height="13" rx="3"/><path d="M42 16h10v9"/><circle cx="32" cy="40" r="4"/>',
 fan:'<circle class="w" cx="32" cy="24" r="17"/><path class="a" d="M32 24l-8-11a11 11 0 0 1 16 0zM32 24l12 6a11 11 0 0 1-7 9zM32 24l-12 6a11 11 0 0 0 7 9z"/><path d="M32 41v10M22 56h20"/>',
 lint:'<rect class="w" x="18" y="22" width="28" height="33" rx="8"/><rect class="a" x="14" y="9" width="36" height="13" rx="4"/><path d="M24 35h16M24 42h16"/>',
 apron:'<path class="w" d="M22 12h20v8l8 6v28a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V26l8-6z"/><rect class="a" x="24" y="36" width="16" height="10" rx="2"/><path d="M22 12c-6 0-8-6-8-6M42 12c6 0 8-6 8-6"/>',
 line:'<rect class="w" x="5" y="12" width="15" height="22" rx="4"/><path d="M20 20h38"/><path class="a" d="M30 20l-5 16h12l-5-16zM46 20l-5 20h12l-5-20z"/>',
 stand:'<rect class="w" x="22" y="6" width="20" height="34" rx="3"/><path d="M28 40l-8 14h24l-8-14"/><rect class="a" x="15" y="54" width="34" height="5" rx="2"/>'
};
const ACC = ["#ffc83d","#ff8a70","#ffc83d","#ff8a70","#ffc83d","#ff8a70","#ffc83d","#ff8a70"];
function art(p, opt = {}) {
 const c = catOf(p.cat), i = C.indexOf(c);
 const bg = opt.bg || c.tint;
 const tag = opt.tags === false ? "" : p.stock === 0 ? '<span class="tag">Sold out</span>' : p.tags.includes("new") ? '<span class="tag new">New</span>' : p.tags.includes("best") ? '<span class="tag best">Bestseller</span>' : "";
 return `<div class="art" style="background:${bg};--a:${ACC[i]}">${tag}<svg viewBox="0 0 64 64" stroke="${c.ink}" aria-hidden="true">${G[p.art] || G.box}</svg></div>`;
}
function catArt(c) { const p = SP().find(x => x.cat === c.id && x.tags.includes("best")) || P.find(x => x.cat === c.id); return art(p, { tags: false, bg: c.tint }); }

/* ---------- state ---------- */
const blank = () => ({ cart: [], user: null, orders: [], myOrders: [], apps: [], log: [], addr: null, q: "", sort: "pop", band: "all", instock: false, tags: [], next: null, acctab: "orders", gal: 0, skin: "maroon", admin: false, demo: true });
let S;
const UI_KEY = "jm-ui", KEEP = ["cart", "skin", "skinTry", "sort", "band", "instock", "of", "af"];
let pushedCart = null, cartTimer;
function save() {
 try { localStorage.setItem(UI_KEY, JSON.stringify(Object.fromEntries(KEEP.map(k => [k, S[k]])))); } catch (e) {}
 // A logged-in shopper's cart lives on the server, so it follows them to other devices.
 const c = JSON.stringify(S.cart);
 if (S.user && c !== pushedCart) { pushedCart = c; clearTimeout(cartTimer); cartTimer = setTimeout(() => api("/api/me/cart", { method: "PUT", body: { cart: S.cart } }).catch(() => {}), 300); }
}
function load() { S = Object.assign(blank(), (() => { try { return JSON.parse(localStorage.getItem(UI_KEY)) || {}; } catch (e) { return {}; } })()); }

async function api(path, { method = "GET", body } = {}) {
 const r = await fetch(path, { method, headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined, credentials: "same-origin", cache: "no-store" });
 let data = {}; try { data = await r.json(); } catch (e) {}
 if (!r.ok) throw new Error(data.error || `The server said ${r.status}.`);
 return data;
}
const withDates = list => list.map(o => ({ ...o, date: new Date(o.t).toLocaleDateString("en-IN", o.seed ? { day: "numeric", month: "short" } : { day: "numeric", month: "short", year: "numeric" }) }));
// Merges a cart into the one saved on the server: quantities from this device win for the same item.
function mergeCart(server, local) { const m = new Map((server || []).map(l => [l.id, l.q])); (local || []).forEach(l => m.set(l.id, l.q)); return [...m].map(([id, q]) => ({ id, q })); }
// Reloads everything from the server. Called on start, after each change, and when the tab regains focus.
async function sync({ mergeLocalCart = false } = {}) {
 const [cat, me] = await Promise.all([api("/api/catalog"), api("/api/me")]);
 S.demo = me.demoMode; S.admin = me.admin;
 if (me.user) { const first = !S.user; S.user = me.user; if (mergeLocalCart) { S.cart = mergeCart(me.user.cart, S.cart); pushedCart = null; } else if (first) { S.cart = me.user.cart.length ? me.user.cart : S.cart; pushedCart = me.user.cart.length ? JSON.stringify(S.cart) : null; } S.addr = S.addr || me.user.addr || null; }
 else S.user = null;
 S.myOrders = withDates(me.orders || []);
 if (S.admin) {
  const a = await api("/api/admin/overview");
  setCatalog(cat.categories, a.products); S.orders = withDates(a.orders); S.apps = a.apps; S.log = a.log;
 } else { setCatalog(cat.categories, cat.products); S.orders = []; S.apps = []; S.log = []; }
 S.cart = S.cart.filter(l => byId[l.id]);
}
// Runs a server action, then refreshes and redraws. Shows the server's message if it fails.
async function act(fn, { okMsg, errEl, rerender = true } = {}) {
 try { const r = await fn(); await sync(); if (rerender) render(); if (okMsg) toast(typeof okMsg === "function" ? okMsg(r) : okMsg); return r; }
 catch (e) { if (errEl && $(errEl)) $(errEl).textContent = e.message; else toast(e.message); return null; }
}

const isRes = () => S.user && S.user.role === "reseller";
function unit(p, q) { if (isRes() && q >= p.moq) return q >= p.moq * 4 ? Math.round(p.ws * 0.93) : p.ws; return p.price; }
function totals() {
 const lines = S.cart.map(l => ({ ...l, p: byId[l.id] })).filter(l => l.p);
 const sub = lines.reduce((s, l) => s + unit(l.p, l.q) * l.q, 0);
 const mrp = lines.reduce((s, l) => s + l.p.mrp * l.q, 0);
 const freeAt = isRes() ? 5000 : 499;
 let ship = sub === 0 || sub >= freeAt ? 0 : isRes() ? 99 : 49;
 if (S.deliv === "pickup") ship = 0;
 const exp = S.deliv === "express" ? 79 : 0;
 const total = sub + ship + exp;
 return { lines, sub, mrp, ship, exp, total, freeAt, gst: total - total / 1.18, count: lines.reduce((s, l) => s + l.q, 0) };
}
function toast(m) { const t = $("toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 1800); }
function addCart(id, q) {
 const p = byId[id]; if (!p || p.stock === 0) return;
 const l = S.cart.find(x => x.id === id);
 const n = Math.min(p.stock, (l ? l.q : 0) + q);
 if (l) l.q = n; else S.cart.push({ id, q: n });
 save(); chrome(); toast(`Added ${q} × ${p.name.split(",")[0]}`);
}

/* ---------- shared bits ---------- */
function priceHTML(p, big) {
 const off = Math.round((1 - p.price / p.mrp) * 100);
 if (isRes()) return `<div class="pr"><b>${inr(p.ws)}</b><span class="ws">wholesale / pc</span></div><div class="ws">From ${p.moq} pcs · retail ${inr(p.price)}</div>`;
 return `<div class="pr"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s><span class="off">${off}% off</span></div>` + (big ? "" : `<div class="ws lock">Reseller price after login</div>`);
}
function stockHTML(p) { return p.stock === 0 ? '<span class="stk out">Sold out, back soon</span>' : p.stock < 15 ? `<span class="stk low">Only ${p.stock} left</span>` : '<span class="stk mut">In stock</span>'; }
function card(p) {
 const q = isRes() ? p.moq : 1;
 return `<div class="pc"><a href="#p-${p.id}" class="pc" aria-label="${esc(p.name)}">${art(p)}<span class="nm">${esc(p.name)}</span></a>${priceHTML(p)}${stockHTML(p)}<button class="add" data-add="${p.id}" data-q="${q}" ${p.stock ? "" : "disabled"}>${p.stock ? (q > 1 ? `Add ${q} to cart` : "Add to cart") : "Notify me"}</button></div>`;
}
const PROBS = [
 { t: "Greasy chimney and stove", s: "Foam cleaner, scrub brush", ids: ["JM105", "JM204", "JM205"], art: "JM105" },
 { t: "Slippery bathroom floor", s: "Stickers, mats, hooks", ids: ["JM301", "JM306", "JM302"], art: "JM301" },
 { t: "Phone in the monsoon", s: "Waterproof pouch and more", ids: ["JM403", "JM402", "JM401"], art: "JM403" },
 { t: "Chopping takes too long", s: "Manual and USB choppers", ids: ["JM101", "JM703", "JM106", "JM108"], art: "JM101" },
 { t: "No space in a small flat", s: "Hooks, shelves, organisers", ids: ["JM405", "JM404", "JM304", "JM802"], art: "JM404" },
 { t: "Kids need something to do", s: "Markers, trucks, bubbles", ids: ["JM502", "JM501", "JM505"], art: "JM501" }
];

/* ---------- views ---------- */
const V = {};
V.home = () => {
 const shelf = ["JM101", "JM403", "JM201", "JM601", "JM302", "JM701", "JM104", "JM502"].map(id => art(byId[id], { tags: false })).join("");
 const best = SP().filter(p => p.tags.includes("best")).slice(0, 8);
 const cheap = SP().filter(p => p.price < 100);
 const ch = byId.JM101;
 return `
 <section class="hero"><div class="wrap">
  <div>
   <p class="hi" lang="hi">जेनिको मार्ट · Mira Road, Mumbai</p>
   <h1>Clever household gadgets at shop-counter prices</h1>
   <p class="lead">Kitchen, cleaning and bathroom helpers from our Mira Road store, delivered across India. Shops and resellers get wholesale rates once approved.</p>
   <div class="ctas"><a class="btn sun" href="#shop">Shop all products</a><a class="btn ghost" href="#reseller">Become a reseller</a></div>
   <div class="facts"><span><b>${SP().length}</b>products in this preview</span><span><b>${C.length}</b>categories</span><span><b>${inr(Math.min(...SP().map(p => p.price)))}</b>lowest price</span></div>
  </div>
  <div class="shop" aria-hidden="true"><div class="aw"><div class="sign"><span>Jenico Mart</span></div></div><div class="shelves">${shelf}</div><div class="shelfcap"><span>Shop no. 17, Poonam Sagar</span><span>Open till 8:30 pm</span></div></div>
 </div></section>

 <section class="band"><div class="wrap">
  <div class="sh"><div><h2>Shop by category</h2><p>Everything is priced and in stock, with no quote forms.</p></div><a href="#shop">See all products</a></div>
  <div class="cgrid">${C.map(c => `<a class="ct" href="#c-${c.id}">${catArt(c)}<span>${esc(c.name)}<small>${SP().filter(p => p.cat === c.id).length} items</small></span></a>`).join("")}</div>
 </div></section>

 <section class="band" style="padding-top:0"><div class="wrap">
  <div class="sh"><div><h2>Fix a problem at home</h2><p>Pick what's bothering you and see the gadgets that solve it.</p></div></div>
  <div class="probs">${PROBS.map((x, i) => `<a class="prob" href="#fix-${i}">${art(byId[x.art], { tags: false })}<span><b>${esc(x.t)}</b><span>${esc(x.s)}</span></span></a>`).join("")}</div>
 </div></section>

 <section class="band visit"><div class="wrap" style="display:block">
  <div class="sh"><div><h2>Bestsellers this month</h2><p>What customers and resellers reorder most.</p></div><a href="#shop">Shop all</a></div>
  <div class="grid">${best.map(card).join("")}</div>
 </div></section>

 <section class="band"><div class="wrap">
  <div class="sh"><div><h2>Under ₹99</h2><p>Small things that make a big difference.</p></div><a href="#under-99">See all ${cheap.length}</a></div>
  <div class="row">${cheap.map(card).join("")}</div>
 </div></section>

 <section class="band resband"><div class="wrap">
  <div>
   <h2>Run a shop or sell online? Buy at wholesale.</h2>
   <p style="margin-top:14px;font-size:17px">Approved resellers see wholesale prices on every product, order in small minimums and get a GST invoice with each order.</p>
   <ol class="steps"><li><span>1</span>Log in with your phone</li><li><span>2</span>Tell us about your business</li><li><span>3</span>Order at wholesale once approved</li></ol>
   <a class="btn sun" href="#reseller">Apply as a reseller</a>
  </div>
  <div class="ladder">
   <b style="font-size:15px">${esc(ch.name)}</b>
   ${[["Retail, 1 pc", ch.price], [`Reseller, ${ch.moq}+ pcs`, ch.ws], [`Carton, ${ch.moq * 4}+ pcs`, Math.round(ch.ws * .93)]].map(([l, v]) => `<div class="lad"><span>${l}</span><span class="bar"><i style="width:${(v / ch.price * 100).toFixed(0)}%"></i></span><b>${inr(v)}</b></div>`).join("")}
   <span style="font-size:13px;color:#555a78">Price per piece, including GST</span>
  </div>
 </div></section>

 <section class="band visit"><div class="wrap">
  <div><h3>Visit the store</h3><p class="mut">Shop no. 17, Kinjal La Vista, opp. Narsima office, Poonam Sagar Complex, Mira Road East 401107. Open daily till 8:30 pm.</p></div>
  <div><h3>Order on WhatsApp or call</h3><p class="mut">096995 27986 or 098331 61361. We reply during shop hours.</p></div>
  <div><h3>Delivery</h3><p class="mut">Free across India over ₹499. Next-day express in Mumbai, or pick up from the store for free.</p></div>
 </div></section>`;
};

function listing(title, sub, list, cat, tint) {
 const bands = { all: [0, 1e9], u100: [0, 100], u250: [100, 250], u500: [250, 500], o500: [500, 1e9] };
 const [lo, hi] = bands[S.band] || bands.all;
 let L = list.filter(p => { const v = isRes() ? p.ws : p.price; return v >= lo && v < hi; }).filter(p => !S.instock || p.stock > 0);
 const k = isRes() ? "ws" : "price";
 if (S.sort === "lo") L = [...L].sort((a, b) => a[k] - b[k]);
 if (S.sort === "hi") L = [...L].sort((a, b) => b[k] - a[k]);
 if (S.sort === "new") L = [...L].sort((a, b) => b.tags.includes("new") - a.tags.includes("new"));
 if (S.sort === "pop") L = [...L].sort((a, b) => b.tags.includes("best") - a.tags.includes("best"));
 const head = cat ? `<div class="chead" style="background:${cat.tint};color:#151733">${catArt(cat)}<div><h1>${esc(title)}</h1><p style="margin-top:6px">${esc(sub)}</p></div></div>` : `<div class="chead" style="background:var(--soft)"><div><h1>${esc(title)}</h1><p class="mut" style="margin-top:6px">${esc(sub)}</p></div></div>`;
 return `<section class="band"><div class="wrap">
  <nav class="crumb" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><span>${esc(title)}</span></nav>
  ${head}
  <div class="layout">
   <aside class="filters" aria-label="Filters">
    <div class="fcats"><h3>Category</h3><a href="#shop" class="${!cat ? "on" : ""}">All products</a>${C.map(c => `<a href="#c-${c.id}" class="${cat && cat.id === c.id ? "on" : ""}">${esc(c.name)}</a>`).join("")}</div>
    <div><h3>Price${isRes() ? " (wholesale)" : ""}</h3>${[["all", "Any price"], ["u100", "Under ₹100"], ["u250", "₹100 to ₹249"], ["u500", "₹250 to ₹499"], ["o500", "₹500 and above"]].map(([v, l]) => `<label><input type="radio" name="band" id="band-${v}" value="${v}" ${S.band === v ? "checked" : ""}>${l}</label>`).join("")}</div>
    <div><h3>Availability</h3><label><input type="checkbox" id="instock" ${S.instock ? "checked" : ""}>Hide sold-out items</label></div>
   </aside>
   <div>
    <div class="bar2"><span class="mut">${L.length} product${L.length === 1 ? "" : "s"}</span><label class="mut" style="display:flex;gap:8px;align-items:center">Sort by <select id="sort">${[["pop", "Bestsellers first"], ["lo", "Price, low to high"], ["hi", "Price, high to low"], ["new", "New arrivals"]].map(([v, l]) => `<option value="${v}" ${S.sort === v ? "selected" : ""}>${l}</option>`).join("")}</select></label></div>
    ${L.length ? `<div class="grid">${L.map(card).join("")}</div>` : `<div class="empty"><h3>Nothing matches these filters</h3><button class="btn" data-act="clearf">Clear filters</button></div>`}
   </div>
  </div>
 </div></section>`;
}
V.shop = () => S.q ? listing(`Results for “${S.q}”`, "Search across all categories.", SP().filter(p => (p.name + " " + p.desc + " " + catOf(p.cat).name).toLowerCase().includes(S.q.toLowerCase()))) : listing("All products", `${SP().length} household gadgets across ${C.length} categories.`, SP());
V.cat = id => { const c = catOf(id); return c ? listing(c.name, c.blurb, SP().filter(p => p.cat === id), c) : V.shop(); };
V.under = () => listing("Under ₹99", "Small helpers that cost less than a cup of chai and a samosa.", SP().filter(p => p.price < 100));
V.fix = i => { const x = PROBS[i] || PROBS[0]; return listing(x.t, "Gadgets our customers buy for this.", x.ids.map(id => byId[id]).filter(p => p && p.active !== false)); };

V.product = id => {
 const p = byId[id]; if (!p) return V.shop();
 if (p.active === false) return `<section class="band"><div class="wrap"><div class="empty"><h2>This product is not available right now</h2><a class="btn" href="#shop">See other products</a></div></div></section>`;
 const c = catOf(p.cat);
 const g = ["", "#ffffff", "#fff5d6", "#f1f1f6"];
 const lbl = ["Front", "Close-up", "In use", "Pack"];
 const q0 = isRes() ? p.moq : 1;
 S.pq = S.pq && S.pid === id ? S.pq : q0; S.pid = id;
 const tiers = isRes()
  ? `<div class="tiers">${[[`1 to ${p.moq - 1} pcs`, p.price, S.pq < p.moq], [`${p.moq}+ pcs`, p.ws, S.pq >= p.moq && S.pq < p.moq * 4], [`${p.moq * 4}+ pcs (carton)`, Math.round(p.ws * .93), S.pq >= p.moq * 4]].map(([l, v, on]) => `<div class="tier ${on ? "on" : ""}"><small>${l}</small><b>${inr(v)}</b><small>per piece</small></div>`).join("")}</div>`
  : `<div class="lockbox"><span>Shop owner or reseller? Wholesale from ${p.moq} pcs after approval.</span><a class="link" href="#reseller">See how</a></div>`;
 const rel = SP().filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
 return `<section class="band"><div class="wrap">
  <nav class="crumb" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><a href="#c-${c.id}">${esc(c.name)}</a><span>/</span><span>${esc(p.name)}</span></nav>
  <div class="pp">
   <div class="gal">
    <div class="main">${art(p, { bg: g[S.gal] || c.tint })}</div>
    <div class="thumbs">${g.map((b, i) => `<button data-gal="${i}" class="${(S.gal || 0) === i ? "on" : ""}" aria-label="${lbl[i]} photo">${art(p, { tags: false, bg: b || c.tint })}</button>`).join("")}</div>
    <p class="ph">Drawings stand in for product photos in this prototype.</p>
   </div>
   <div class="pinfo">
    <div><span class="sku">${p.id} · ${esc(c.name)}</span><h1 style="margin-top:6px">${esc(p.name)}</h1></div>
    <p style="font-size:17px">${esc(p.desc)}</p>
    <div class="pbox">
     ${isRes() ? `<div class="pr"><b>${inr(unit(p, S.pq))}</b><span class="ws">per piece at ${S.pq} pcs</span></div>` : `<div class="pr"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s><span class="off">${Math.round((1 - p.price / p.mrp) * 100)}% off</span></div><span class="mut" style="font-size:13px;margin-top:-8px">Inclusive of GST</span>`}
     ${tiers}
     ${stockHTML(p)}
     <div class="buy">
      <div class="qty" role="group" aria-label="Quantity"><button data-pq="-1" aria-label="Fewer">−</button><span id="pqv">${S.pq}</span><button data-pq="1" aria-label="More">+</button></div>
      <button class="btn" data-add="${p.id}" data-q="${S.pq}" ${p.stock ? "" : "disabled"}>Add to cart</button>
      <button class="btn red" data-buy="${p.id}" ${p.stock ? "" : "disabled"}>Buy now</button>
     </div>
    </div>
    <div class="pin"><label class="sr" for="pin">Pincode</label><input id="pin" type="text" inputmode="numeric" maxlength="6" placeholder="Enter pincode"><button class="btn ghost" data-act="pin">Check delivery</button></div>
    <div id="pinr"></div>
    <div><h3 style="margin-bottom:8px">Why you'll like it</h3><ul class="feat">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul></div>
    <table class="spec"><tbody><tr><td>Product code</td><td>${p.id}</td></tr><tr><td>Category</td><td>${esc(c.name)}</td></tr><tr><td>MRP</td><td>${inr(p.mrp)}</td></tr><tr><td>Reseller minimum</td><td>${p.moq} pieces</td></tr><tr><td>Returns</td><td>7-day replacement if damaged</td></tr></tbody></table>
   </div>
  </div>
  <div style="margin-top:56px"><div class="sh"><h2>More in ${esc(c.name)}</h2><a href="#c-${c.id}">See all</a></div><div class="grid">${rel.map(card).join("")}</div></div>
 </div></section>`;
};

V.cart = () => {
 const t = totals();
 if (!t.lines.length) return `<section class="band"><div class="wrap"><div class="empty"><h2>Your cart is empty</h2><p class="mut">Find something useful for the house.</p><a class="btn" href="#shop">Start shopping</a></div></div></section>`;
 const left = Math.max(0, t.freeAt - t.sub);
 return `<section class="band"><div class="wrap">
  <h1 style="margin-bottom:6px">Your cart</h1><p class="mut" style="margin-bottom:20px">${t.count} item${t.count === 1 ? "" : "s"}${isRes() ? " · wholesale prices applied" : ""}</p>
  <div class="cartg">
   <div>${t.lines.map(l => { const u = unit(l.p, l.q); const short = isRes() && l.q < l.p.moq; return `<div class="line">
    <a href="#p-${l.p.id}">${art(l.p, { tags: false })}</a>
    <div><a class="nm" href="#p-${l.p.id}">${esc(l.p.name)}</a><div class="meta">${inr(u)} per piece${isRes() && !short ? " (wholesale)" : ""}</div>${short ? `<div class="warn">Add ${l.p.moq - l.q} more for the wholesale price of ${inr(l.p.ws)}</div>` : ""}
     <div style="display:flex;gap:14px;align-items:center;margin-top:8px"><div class="qty" role="group" aria-label="Quantity"><button data-cq="${l.p.id}" data-d="-1" aria-label="Fewer">−</button><span>${l.q}</span><button data-cq="${l.p.id}" data-d="1" aria-label="More">+</button></div><button class="link" data-rm="${l.p.id}">Remove</button></div></div>
    <div class="rt"><b>${inr(u * l.q)}</b>${!isRes() ? `<s class="mut" style="font-size:13px">${inr(l.p.mrp * l.q)}</s>` : ""}</div></div>`; }).join("")}
   </div>
   <aside class="sum" aria-label="Order summary">
    <div class="awn" aria-hidden="true"></div>
    <h3>Order summary</h3>
    ${left > 0 ? `<p style="font-size:14px">Add <b>${inr(left)}</b> more for free delivery</p><div class="free"><i style="width:${Math.min(100, t.sub / t.freeAt * 100)}%"></i></div>` : `<p class="note ok" style="font-weight:700">You get free delivery</p>`}
    <div class="r"><span>Items</span><span>${inr(t.sub)}</span></div>
    ${!isRes() ? `<div class="r" style="color:var(--ok)"><span>You save on MRP</span><span>${inr(t.mrp - t.sub)}</span></div>` : ""}
    <div class="r"><span>Delivery</span><span>${t.ship ? inr(t.ship) : "Free"}</span></div>
    <div class="r tot"><span>Total</span><span>${inr(t.sub + t.ship)}</span></div>
    <span class="mut" style="font-size:13px">Includes GST of ${inr((t.sub + t.ship) - (t.sub + t.ship) / 1.18)}</span>
    <a class="btn full red" href="#checkout">Check out</a>
    <a class="link" href="#shop" style="text-align:center">Keep shopping</a>
   </aside>
  </div>
 </div></section>`;
};

V.checkout = () => {
 const t = totals();
 if (!t.lines.length) return V.cart();
 if (!S.user || !S.user.name) { S.next = "checkout"; return V.login("Log in to check out", "We'll send a one-time code to your phone. No password needed."); }
 const a = S.addr || {};
 const pays = isRes() ? [["upi", "UPI", "Google Pay, PhonePe, Paytm or any UPI app"], ["bank", "Bank transfer", "NEFT or IMPS, order ships once payment is received"], ["card", "Card", "Debit or credit card"]] : [["upi", "UPI", "Google Pay, PhonePe, Paytm or any UPI app"], ["card", "Card", "Debit or credit card"], ["cod", "Cash on delivery", "Pay when it arrives, ₹30 extra"]];
 S.pay = pays.some(x => x[0] === S.pay) ? S.pay : "upi";
 S.deliv = S.deliv || "std";
 const cod = S.pay === "cod" ? 30 : 0;
 const tot = t.total + cod;
 return `<section class="band"><div class="wrap">
  <h1 style="margin-bottom:22px">Checkout</h1>
  <div class="cartg">
   <form class="co" id="coform">
    <div class="stepc done"><h3><span>✓</span>Logged in</h3><p>${esc(S.user.name || "Customer")} · +91 ${esc(S.user.phone)} ${isRes() ? '<span class="who">Reseller</span>' : ""}</p></div>
    <div class="stepc"><h3><span>2</span>Delivery address</h3>
     <div class="f2">
      <label class="fld">Full name<input type="text" id="a-name" value="${esc(a.name || S.user.name || "")}" required></label>
      <label class="fld">Pincode<input type="text" id="a-pin" inputmode="numeric" maxlength="6" value="${esc(a.pin || "")}" required></label>
     </div>
     <label class="fld">House, building and street<input type="text" id="a-line" value="${esc(a.line || "")}" required></label>
     <div class="f2"><label class="fld">City<input type="text" id="a-city" value="${esc(a.city || "")}" required></label><label class="fld">State<select id="a-state">${["Maharashtra", "Gujarat", "Karnataka", "Delhi", "Tamil Nadu", "Telangana", "Uttar Pradesh", "West Bengal", "Other"].map(s => `<option ${a.state === s ? "selected" : ""}>${s}</option>`).join("")}</select></label></div>
     ${isRes() ? `<label class="fld">GSTIN for invoice <small>Optional. Add it to claim input credit.</small><input type="text" id="a-gst" maxlength="15" value="${esc(a.gst || (S.user.biz && S.user.biz.gst) || "")}"></label>` : ""}
    </div>
    <div class="stepc"><h3><span>3</span>Delivery speed</h3>
     ${[["std", "Standard", "3 to 5 working days across India", t.ship ? inr(t.ship) : "Free"], ["express", "Express, Mumbai only", "Next working day", "+₹79"], ["pickup", "Pick up from store", "Ready in 2 hours at Poonam Sagar, Mira Road", "Free"]].map(([v, l, s, pr]) => `<label class="opt"><input type="radio" name="deliv" id="d-${v}" value="${v}" ${S.deliv === v ? "checked" : ""}><div><b>${l}</b><small>${s}</small></div><b>${pr}</b></label>`).join("")}
    </div>
    <div class="stepc"><h3><span>4</span>Payment</h3>
     ${pays.map(([v, l, s]) => `<label class="opt"><input type="radio" name="pay" id="p-${v}" value="${v}" ${S.pay === v ? "checked" : ""}><div><b>${l}</b><small>${s}</small></div></label>`).join("")}
     <p class="err" id="coerr"></p>
     <button class="btn red full" type="submit">Pay ${inr(tot)} and place order</button>
     <p class="mut" style="font-size:13px;text-align:center">Prototype: no payment is taken.</p>
    </div>
   </form>
   <aside class="sum" aria-label="Order summary">
    <div class="awn" aria-hidden="true"></div>
    <h3>${t.count} item${t.count === 1 ? "" : "s"}</h3>
    <div class="mini">${t.lines.map(l => art(l.p, { tags: false })).join("")}</div>
    <div class="r"><span>Items</span><span>${inr(t.sub)}</span></div>
    <div class="r"><span>Delivery</span><span>${t.ship + t.exp ? inr(t.ship + t.exp) : "Free"}</span></div>
    ${cod ? `<div class="r"><span>Cash on delivery</span><span>${inr(cod)}</span></div>` : ""}
    <div class="r tot"><span>Total</span><span>${inr(tot)}</span></div>
    <span class="mut" style="font-size:13px">Includes GST of ${inr(tot - tot / 1.18)}. ${isRes() ? "A GST invoice comes with your order." : ""}</span>
    <a class="link" href="#cart" style="text-align:center">Edit cart</a>
   </aside>
  </div>
 </div></section>`;
};

V.login = (title, sub) => {
 const step = S.otpPhone ? "otp" : "phone";
 const needName = S.user && !S.user.name;
 if (needName) return `<section class="band"><div class="wrap"><form class="auth" id="nameform"><div class="awn" aria-hidden="true"></div><h2>Welcome to Jenico Mart</h2><p class="mut">What should we call you?</p><label class="fld">Your name<input type="text" id="nm" autocomplete="name" required></label><button class="btn full" type="submit">Continue</button></form></div></section>`;
 return `<section class="band"><div class="wrap">
  <form class="auth" id="${step === "phone" ? "phform" : "otpform"}">
   <div class="awn" aria-hidden="true"></div>
   <h2>${esc(title || "Log in or sign up")}</h2>
   <p class="mut">${esc(sub || "Customers and resellers use the same login. Enter your mobile number and we'll text you a code.")}</p>
   ${step === "phone" ? `
    <label class="fld" for="ph">Mobile number</label>
    <div class="phone"><span>+91</span><input id="ph" type="tel" inputmode="numeric" maxlength="10" placeholder="98765 43210" autocomplete="tel-national" required></div>
    <p class="err" id="perr"></p>
    <button class="btn full" type="submit">Send code</button>` : `
    <p>Code sent to <b>+91 ${esc(S.otpPhone)}</b> <button type="button" class="link" data-act="chgph">Change</button></p>
    <label class="fld" for="otp">6-digit code</label>
    <input id="otp" class="otpbox" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code" required>
    <p class="demo">Prototype: the code is 123456.</p>
    <p class="err" id="perr"></p>
    <button class="btn full" type="submit">Verify and continue</button>
    <button type="button" class="link" data-act="resend" style="justify-self:center">Resend code</button>`}
   <p class="mut" style="font-size:13px">By continuing you agree to the terms and privacy policy.</p>
  </form>
 </div></section>`;
};

const PERK = {
 tag: '<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
 box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
 doc: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
 chat: '<path d="M21 12a8 8 0 0 1-12 7l-5 1 1-4a8 8 0 1 1 16-4z"/>'
};
function resStatus(u) {
 if (!u) return "";
 if (u.role === "pending") return `<div class="status pend"><h3>Application under review</h3><p>Thanks, ${esc(u.name)}. We're checking the details for <b>${esc(u.biz.name)}</b>. You'll get a WhatsApp message on +91 ${esc(u.phone)} once you're approved.</p><p style="font-size:14px">Until then you can shop at retail prices.</p><div style="display:flex;flex-wrap:wrap;gap:10px"><a class="btn" href="#shop">Browse products</a><button class="btn ghost" data-act="approve">Prototype: approve now</button></div></div>`;
 if (u.role === "reseller") return `<div class="status yes"><h3>You're an approved reseller</h3><p><b>${esc(u.biz.name)}</b> sees wholesale prices on every product. Minimum quantities show on each item.</p><a class="btn" href="#shop" style="justify-self:start">Shop at wholesale</a></div>`;
 return "";
}
V.reseller = () => {
 const u = S.user;
 const perks = [["tag", "Wholesale price on every product", "Usually 40 to 45% below retail, with an extra carton discount."], ["box", "Small minimums", "Start from 2 to 48 pieces depending on the item, mixed across products."], ["doc", "GST invoice with every order", "Add your GSTIN once and claim input credit."], ["chat", "New stock alerts on WhatsApp", "Hear about new arrivals before they go on the site."]];
 let right = resStatus(u);
 if (!u) right = `<div class="auth" style="margin:0;max-width:none"><div class="awn" aria-hidden="true"></div><h3>Step 1: log in with your phone</h3><p class="mut">Use the number you'll order from. Then tell us about your business.</p><button class="btn full" data-act="goLogin" data-next="reseller">Log in to apply</button></div>`;
 else if (right) {}
 else { const b = S.biz || {}; right = `<form class="auth" id="resform" style="margin:0;max-width:none"><div class="awn" aria-hidden="true"></div><h3>Tell us about your business</h3>
  <p class="mut" style="font-size:14px">Logged in as +91 ${esc(u.phone)}</p>
  <div class="f2"><label class="fld">Your name<input type="text" id="r-name" value="${esc(b.owner || u.name || "")}" required></label><label class="fld">Business name<input type="text" id="r-biz" value="${esc(b.name || "")}" required></label></div>
  <label class="fld">How do you sell?<select id="r-type">${["Retail shop", "Instagram or WhatsApp", "Meesho, Amazon or Flipkart seller", "Gift or return-gift business", "Other"].map(x => `<option ${b.type === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>
  <div class="f2"><label class="fld">City<input type="text" id="r-city" value="${esc(b.city || "")}" required></label><label class="fld">Pincode<input type="text" id="r-pin" inputmode="numeric" maxlength="6" value="${esc(b.pin || "")}" required></label></div>
  <label class="fld">GSTIN <small>Optional. Needed for GST invoices.</small><input type="text" id="r-gst" maxlength="15" value="${esc(b.gst || "")}"></label>
  <label class="fld">Expected monthly order<select id="r-vol">${["Under ₹10,000", "₹10,000 to ₹50,000", "₹50,000 to ₹2 lakh", "Over ₹2 lakh"].map(x => `<option ${b.vol === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>
  <label class="fld">Shop photo or visiting card <small>Optional. Helps us approve faster.</small><input type="file" id="r-file" accept="image/*,.pdf"></label>
  <button class="btn red full" type="submit">Submit application</button></form>`; }
 return `<section class="band"><div class="wrap rs">
  <div>
   <nav class="crumb" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><span>Reseller programme</span></nav>
   <h1>Wholesale prices for shops and online sellers</h1>
   <p style="font-size:17px;margin-top:14px">Join the resellers who stock Jenico gadgets in their shops and online stores. Apply once, and every product shows your wholesale price.</p>
   <div class="perks">${perks.map(([i, t, s]) => `<div class="perk"><i><svg viewBox="0 0 24 24" aria-hidden="true">${PERK[i]}</svg></i><div><b>${t}</b><p class="mut" style="font-size:15px">${s}</p></div></div>`).join("")}</div>
  </div>
  <div>${right}</div>
 </div></section>`;
};

V.account = () => {
 if (!S.user || !S.user.name) { S.next = "account"; return V.login(); }
 const u = S.user, tab = S.acctab;
 const tabs = [["orders", "My orders"], ["addr", "Addresses"], ["profile", "Profile"], ["res", "Reseller"]];
 let body = "";
 const mine = S.myOrders;
 if (tab === "orders") body = mine.length ? mine.map(o => `<div class="ord"><div class="top"><div><b>Order ${esc(o.id)}</b><div class="mut" style="font-size:14px">${esc(o.date)} · ${o.count} item${o.count === 1 ? "" : "s"} · ${inr(o.total)}</div></div><span class="who">${esc(o.payLabel)}</span></div><div class="mini">${o.items.map(i => byId[i] ? art(byId[i], { tags: false }) : "").join("")}</div><div class="track">${["Placed", "Packed", "Shipped", "Delivered"].map((s, i) => `<div class="${i <= o.stage ? "on" : ""}">${s}</div>`).join("")}</div>${o.stage < 3 ? `<button class="link" data-adv="${esc(o.id)}" style="justify-self:start">Prototype: move to next step</button>` : ""}</div>`).join("") : `<div class="empty"><h3>No orders yet</h3><a class="btn" href="#shop">Start shopping</a></div>`;
 if (tab === "addr") body = S.addr ? `<div class="ord"><b>${esc(S.addr.name)}</b><p>${esc(S.addr.line)}, ${esc(S.addr.city)}, ${esc(S.addr.state)} ${esc(S.addr.pin)}</p><span class="mut" style="font-size:14px">Saved from your last order</span></div>` : `<div class="empty"><h3>No saved addresses</h3><p class="mut">Your address is saved when you place an order.</p></div>`;
 if (tab === "profile") body = `<div class="ord"><table class="spec"><tbody><tr><td>Name</td><td>${esc(u.name)}</td></tr><tr><td>Mobile</td><td>+91 ${esc(u.phone)}</td></tr><tr><td>Account type</td><td>${u.role === "reseller" ? "Approved reseller" : u.role === "pending" ? "Customer, reseller application under review" : "Customer"}</td></tr></tbody></table><button class="btn ghost" data-act="logout" style="justify-self:start">Log out</button></div>`;
 if (tab === "res") body = u.role === "customer" ? `<div class="status pend"><h3>Buying for a shop?</h3><p>Apply to see wholesale prices on every product.</p><a class="btn" href="#reseller">Apply as a reseller</a></div>` : resStatus(u);
 return `<section class="band"><div class="wrap">
  <h1>Hi, ${esc(u.name)}</h1><p class="mut" style="margin:6px 0 26px">+91 ${esc(u.phone)} ${u.role === "reseller" ? '<span class="who">Reseller · ' + esc(u.biz.name) + "</span>" : ""}</p>
  <div class="acc"><nav class="tabs" aria-label="Account sections">${tabs.map(([k, l]) => `<button data-tab="${k}" class="${tab === k ? "on" : ""}">${l}</button>`).join("")}</nav><div style="display:grid;gap:16px">${body}</div></div>
 </div></section>`;
};

V.done = () => {
 const o = S.lastOrder;
 if (!o) return V.home();
 return `<section class="band"><div class="wrap"><div class="fin">
  <div class="tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></div>
  <h1>Order placed</h1>
  <p style="font-size:17px">Order <b>${esc(o.id)}</b> for ${inr(o.total)} is confirmed. We've sent the details to +91 ${esc(o.phone)} on WhatsApp${o.gst ? ", with your GST invoice" : ""}.</p>
  <div class="mini">${o.items.map(i => byId[i] ? art(byId[i], { tags: false }) : "").join("")}</div>
  ${o.paymentRef ? `<p class="mut" style="font-size:13px">Mock payment reference ${esc(o.paymentRef)}</p>` : ""}
  <p class="mut">${o.deliv === "pickup" ? "Pick it up from the Mira Road store, usually within 2 hours." : o.deliv === "express" ? "Arrives the next working day." : "Arrives in 3 to 5 working days."}</p>
  <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center"><button class="btn" data-act="toOrders">Track order</button><a class="btn ghost" href="#shop">Keep shopping</a></div>
 </div></div></section>`;
};


const PICK = ["maroon", "plum", "emerald"];
const SKINS = [
 ["cobalt", "Cobalt and tomato", "The current look. Bright and friendly, but close to many tech brands.", ["#2438c9", "#d1301f", "#ffc83d", "#f6f5f0"]],
 ["plum", "Royal plum and saffron", "Deep plum with saffron orange and gold. Feels premium and festive, like a gift shop.", ["#4b1a63", "#c2410c", "#f6b73c", "#f8f1e8"]],
 ["maroon", "Maroon and marigold", "Keeps Jenico's red, deepened to maroon, with marigold and an ink-navy trade band. Rich and traditional.", ["#7a1631", "#1f2a44", "#ffb020", "#fbf0ec"]],
 ["emerald", "Emerald and gold", "Deep green with gold and terracotta. Calm, trustworthy and upmarket.", ["#0b5d4b", "#b8432a", "#e9b949", "#f4f0e4"]],
 ["midnight", "Midnight and coral", "Dark navy with coral and soft yellow. Confident, like a big marketplace.", ["#172554", "#c9402b", "#ffd166", "#f4f3ef"]],
 ["peacock", "Peacock and tangerine", "Peacock teal with tangerine. Fresh and modern, and stands out from other shops.", ["#0f5c6e", "#b8430f", "#ffb347", "#eef5f2"]],
 ["saffron", "Saffron and forest", "Warm saffron as the main colour, with forest green for the trade band. Bold and very Indian.", ["#c2410c", "#1b4332", "#ffd23f", "#fff5ea"]]
];
V.themes = () => `<section class="band"><div class="wrap">
 <nav class="crumb" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><span>Colour themes</span></nav>
 <div class="sh"><div><h1>Choose a colour theme</h1><p style="max-width:44em">Each card shows the header, the main banner, the reseller band and product prices in that theme. Press "Try on the site" to see every page in it, and switch back any time from the Prototype bar.</p></div></div>
 <div class="th">${SKINS.map(([k, n, d, sw]) => `<div class="tc ${S.skin === k ? "cur" : ""}" data-skin="${k}">
  <div class="mh"><span class="logo"><b>jenico</b><i>MART</i></span><span class="c">Cart 2</span></div>
  <div class="mhero"><div><h3>Clever household gadgets</h3><div class="b"><span>Shop all</span><span>For shops</span></div></div>${art(byId.JM101, { tags: false })}</div>
  <div class="awn" aria-hidden="true"></div>
  <div class="mres">Reseller price ₹142 from 6 pcs<span>Apply</span></div>
  <div class="mprod">${["JM403", "JM601", "JM302"].map(id => `<div>${art(byId[id], { tags: false })}<b>${inr(byId[id].price)}</b></div>`).join("")}</div>
  <div class="info"><h3>${n}${S.skin === k ? ' <span class="who">Showing now</span>' : ""}</h3><p>${d}</p><div class="sw">${sw.map(c => `<i style="background:${c}" title="${c}"></i>`).join("")}</div>
  <button class="btn" data-skinset="${k}">Try on the site</button></div>
 </div>`).join("")}</div>
</div></section>`;
/* ---------- admin panel ---------- */
const FIELDS = ["name", "cat", "art", "mrp", "price", "ws", "moq", "stock", "tags", "desc", "features", "active"];
// Saves product changes on the server and updates this page's copy straight away.
async function saveProd(id, ch, isNew) {
 const r = isNew ? await api("/api/admin/products", { method: "POST", body: { id, ...ch } }) : await api("/api/admin/products/" + encodeURIComponent(id), { method: "PATCH", body: ch });
 const p = r.product; if (byId[p.id]) Object.assign(byId[p.id], p); else { P.push(p); byId[p.id] = p; }
 return p;
}
const DAY = 864e5;
const fmtD = t => new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
const STAGES = ["Placed", "Packed", "Shipped", "Delivered"];
const AN = [["admin", "Dashboard", '<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z"/>'], ["admin-products", "Products", '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'], ["admin-bulk", "Bulk update", '<path d="M4 4h16v16H4zM4 10h16M10 4v16"/>'], ["admin-orders", "Orders", '<path d="M6 2h12l2 5v15H4V7z"/><path d="M4 7h16M9 12h6"/>'], ["admin-resellers", "Resellers", '<circle cx="9" cy="8" r="4"/><path d="M2 21c1-4 4-6 7-6s6 2 7 6M17 11l2 2 4-4"/>']];
function adminShell(r, body) {
 const pend = (S.apps || []).filter(a => a.status === "pending").length;
 const newO = S.orders.filter(o => o.stage === 0).length;
 return `<div class="adm">
  <aside class="aside"><a class="logo" href="#admin"><b>jenico</b><i>ADMIN</i></a>
   <nav class="anav" aria-label="Admin">${AN.map(([h, l, ic]) => `<a href="#${h}" class="${r === h || (h === "admin-products" && /^admin-(edit|new)/.test(r)) ? "on" : ""}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg><span>${l}</span>${h === "admin-resellers" && pend ? `<em>${pend}</em>` : h === "admin-orders" && newO ? `<em>${newO}</em>` : ""}</a>`).join("")}</nav>
   <div class="aside-foot"><a href="#home" class="btn ghost full">Open storefront</a><button class="link" data-act="alogout">Log out</button></div>
  </aside>
  <div class="amain">${body}</div>
 </div>`;
}
V.alogin = () => `<div class="alog"><form class="auth" id="aform"><div class="awn" aria-hidden="true"></div>
 <a class="logo" href="#admin"><b>jenico</b><i>ADMIN</i></a>
 <h2>Staff login</h2><p class="mut">Private to Jenico Mart staff. Customers log in on the storefront.</p>
 <label class="fld">Email<input type="email" id="aem" autocomplete="username" required></label>
 <label class="fld">Password<input type="password" id="apw" autocomplete="current-password" required></label>
 <p class="demo">Prototype: use admin@jenicomart.com and the password jenico.</p>
 <p class="err" id="aerr"></p>
 <button class="btn full" type="submit">Log in</button>
 <a class="link" href="#home" style="justify-self:center">Back to the store</a></form></div>`;

V.adash = () => {
 const now = Date.now(), O = S.orders;
 const days = [...Array(7)].map((_, i) => { const d0 = new Date(now - (6 - i) * DAY); d0.setHours(0, 0, 0, 0); const d1 = +d0 + DAY; const list = O.filter(o => o.t >= +d0 && o.t < d1); return { l: d0.toLocaleDateString("en-IN", { weekday: "short" }), v: list.reduce((s, o) => s + o.total, 0), n: list.length }; });
 const max = Math.max(1, ...days.map(d => d.v));
 const today = days[6], week = days.reduce((s, d) => s + d.v, 0);
 const low = P.filter(p => p.active !== false && p.stock < 15).sort((a, b) => a.stock - b.stock);
 const pend = (S.apps || []).filter(a => a.status === "pending");
 const toPack = O.filter(o => o.stage === 0);
 const resShare = O.filter(o => o.res).reduce((s, o) => s + o.total, 0) / Math.max(1, O.reduce((s, o) => s + o.total, 0));
 return `<div class="ahead"><div><h1>Good ${new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"}</h1><p class="mut">Here's the store today. Sample orders are included for the prototype.</p></div><a class="btn" href="#admin-new">Add product</a></div>
 <div class="kpis">
  <a class="kpi" href="#admin-orders"><span>Sales today</span><b>${inr(today.v)}</b><small>${today.n} order${today.n === 1 ? "" : "s"}</small></a>
  <a class="kpi" href="#admin-orders"><span>Last 7 days</span><b>${inr(week)}</b><small>${Math.round(resShare * 100)}% from resellers</small></a>
  <a class="kpi warn" href="#admin-orders"><span>To pack</span><b>${toPack.length}</b><small>orders waiting</small></a>
  <a class="kpi warn" href="#admin-resellers"><span>Reseller requests</span><b>${pend.length}</b><small>waiting for approval</small></a>
 </div>
 <div class="agrid">
  <section class="apanel"><h3>Sales, last 7 days</h3><div class="bars">${days.map(d => `<div class="bcol"><span class="bv">${d.v ? inr(d.v) : ""}</span><i style="height:${(d.v / max * 100).toFixed(0)}%"></i><span>${d.l}</span></div>`).join("")}</div></section>
  <section class="apanel"><div class="ph2"><h3>Low stock</h3><a href="#admin-products">All products</a></div>${low.length ? low.slice(0, 6).map(p => `<div class="lrow">${art(p, { tags: false })}<div><a href="#admin-edit-${p.id}">${esc(p.name)}</a><small class="mut">${p.id}</small></div><b class="${p.stock === 0 ? "z" : ""}">${p.stock === 0 ? "Sold out" : p.stock + " left"}</b></div>`).join("") : '<p class="mut">Everything is well stocked.</p>'}</section>
  <section class="apanel"><div class="ph2"><h3>Orders to pack</h3><a href="#admin-orders">All orders</a></div>${toPack.length ? toPack.slice(0, 5).map(o => `<div class="lrow"><div><b>${esc(o.id)}</b> ${o.res ? '<span class="who">Reseller</span>' : ""}<small class="mut">${esc(o.name || "Customer")} · ${esc(o.city || "")} · ${o.count} pcs</small></div><b>${inr(o.total)}</b><button class="btn" data-ostage="${esc(o.id)}">Mark packed</button></div>`).join("") : '<p class="mut">Nothing to pack right now.</p>'}</section>
  <section class="apanel"><div class="ph2"><h3>Recent changes</h3></div>${(S.log || []).length ? S.log.slice(0, 6).map(l => `<div class="lrow"><div>${esc(l.m)}<small class="mut">${new Date(l.t).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })} · live on the store</small></div></div>`).join("") : '<p class="mut">Edits you make to products show here, and appear on the storefront straight away.</p>'}</section>
 </div>`;
};

V.aprods = () => {
 const f = S.af || {};
 let L = P.filter(p => (!f.cat || p.cat === f.cat) && (!f.q || (p.name + p.id).toLowerCase().includes(f.q.toLowerCase())) && (f.st !== "low" || p.stock < 15) && (f.st !== "hidden" || p.active === false));
 return `<div class="ahead"><div><h1>Products</h1><p class="mut">${P.length} products · edit price or stock right in the list, or open one to change everything.</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn ghost" href="#admin-bulk">Bulk update</a><a class="btn" href="#admin-new">Add product</a></div></div>
 <div class="afil">
  <label class="sr" for="af-q">Search products</label><input type="text" id="af-q" placeholder="Search by name or code" value="${esc(f.q || "")}">
  <label class="sr" for="af-cat">Category</label><select id="af-cat"><option value="">All categories</option>${C.map(c => `<option value="${c.id}" ${f.cat === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>
  <label class="sr" for="af-st">Show</label><select id="af-st">${[["", "All products"], ["low", "Low stock (under 15)"], ["hidden", "Hidden from store"]].map(([v, l]) => `<option value="${v}" ${(f.st || "") === v ? "selected" : ""}>${l}</option>`).join("")}</select>
 </div>
 <div class="scroll apanel" style="padding:0"><table class="atab"><thead><tr><th>Product</th><th>Category</th><th>Retail ₹</th><th>Wholesale ₹</th><th>Min qty</th><th>Stock</th><th>On store</th><th></th></tr></thead><tbody>
 ${L.map(p => `<tr class="${p.active === false ? "off" : ""}"><td><div class="pcell">${art(p, { tags: false })}<div><a href="#admin-edit-${p.id}">${esc(p.name)}</a><small class="mut">${p.id}</small></div></div></td><td>${esc(catOf(p.cat)?.name || p.cat)}</td>
  <td><input class="ni" type="number" min="1" aria-label="Retail price for ${esc(p.id)}" data-inl="${p.id}" data-f="price" value="${p.price}"></td>
  <td><input class="ni" type="number" min="1" aria-label="Wholesale price for ${esc(p.id)}" data-inl="${p.id}" data-f="ws" value="${p.ws}"></td>
  <td><input class="ni" type="number" min="1" aria-label="Minimum quantity for ${esc(p.id)}" data-inl="${p.id}" data-f="moq" value="${p.moq}"></td>
  <td><input class="ni ${p.stock < 15 ? "lowi" : ""}" type="number" min="0" aria-label="Stock for ${esc(p.id)}" data-inl="${p.id}" data-f="stock" value="${p.stock}"></td>
  <td><label class="sw2"><input type="checkbox" data-act2="${p.id}" ${p.active !== false ? "checked" : ""} aria-label="Show ${esc(p.id)} on store"><span></span></label></td>
  <td><a href="#admin-edit-${p.id}" class="link">Edit</a></td></tr>`).join("")}
 </tbody></table>${L.length ? "" : '<p class="mut" style="padding:20px">No products match.</p>'}</div>`;
};

V.aedit = id => {
 const isNew = !id;
 const p = isNew ? { id: "JM" + (Math.max(...P.map(x => +x.id.slice(2))) + 1), name: "", cat: "kitchen", art: "box", mrp: "", price: "", ws: "", moq: 6, stock: 0, tags: [], desc: "", features: [], active: true } : byId[id];
 if (!p) return V.aprods();
 const D = S.draft && S.draft.id === p.id ? S.draft : p;
 return `<div class="ahead"><div><nav class="crumb"><a href="#admin-products">Products</a><span>/</span><span>${isNew ? "New product" : esc(p.id)}</span></nav><h1>${isNew ? "Add a product" : esc(p.name)}</h1></div>${isNew ? "" : `<a class="btn ghost" href="#p-${p.id}">View on store</a>`}</div>
 <div class="aedit">
  <form class="apanel co" id="eform" data-id="${p.id}" data-new="${isNew ? 1 : ""}">
   <div class="f2"><label class="fld">Product name<input type="text" id="e-name" value="${esc(D.name)}" required></label><label class="fld">Product code<input type="text" id="e-id" value="${esc(p.id)}" readonly></label></div>
   <div class="f2"><label class="fld">Category<select id="e-cat">${C.map(c => `<option value="${c.id}" ${D.cat === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label>
   <label class="fld">Picture <small>Real photos upload here. The prototype uses drawings.</small><select id="e-art">${Object.keys(G).map(k => `<option ${D.art === k ? "selected" : ""}>${k}</option>`).join("")}</select></label></div>
   <h3>Prices, including GST</h3>
   <div class="f4"><label class="fld">MRP ₹<input type="number" id="e-mrp" min="1" value="${D.mrp}" required></label><label class="fld">Retail price ₹<input type="number" id="e-price" min="1" value="${D.price}" required></label><label class="fld">Wholesale ₹<input type="number" id="e-ws" min="1" value="${D.ws}" required></label><label class="fld">Reseller min qty<input type="number" id="e-moq" min="1" value="${D.moq}" required></label></div>
   <p class="mut" style="font-size:14px" id="e-calc"></p>
   <div class="f2"><label class="fld">Stock<input type="number" id="e-stock" min="0" value="${D.stock}" required></label>
   <fieldset class="fld" style="border:0;padding:0;margin:0"><legend style="margin-bottom:5px">Labels</legend><div style="display:flex;gap:14px;flex-wrap:wrap">${[["best", "Bestseller"], ["new", "New"]].map(([v, l]) => `<label style="display:flex;gap:6px;align-items:center;font-weight:500"><input type="checkbox" id="e-t-${v}" ${D.tags.includes(v) ? "checked" : ""}>${l}</label>`).join("")}</div></fieldset></div>
   <label class="fld">Short description<textarea id="e-desc" rows="2">${esc(D.desc)}</textarea></label>
   <label class="fld">Features <small>One per line</small><textarea id="e-feat" rows="3">${esc(D.features.join("\n"))}</textarea></label>
   <label class="opt"><input type="checkbox" id="e-active" ${D.active !== false ? "checked" : ""}><div><b>Show on the store</b><small>Turn off to hide it without deleting it</small></div></label>
   <p class="err" id="eerr"></p>
   <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" type="submit">${isNew ? "Add product" : "Save changes"}</button><a class="btn ghost" href="#admin-products">Cancel</a></div>
  </form>
  <aside class="apanel" style="position:sticky;top:20px"><h3 style="margin-bottom:12px">Live preview</h3><div id="eprev"></div><p class="mut" style="font-size:13px;margin-top:12px">This is how the card looks on the storefront. Saved changes show there straight away.</p></aside>
 </div>`;
};
function readEdit() {
 const n = id => +$(id).value;
 return { id: $("eform").dataset.id, name: $("e-name").value.trim(), cat: $("e-cat").value, art: $("e-art").value, mrp: n("e-mrp"), price: n("e-price"), ws: n("e-ws"), moq: n("e-moq"), stock: n("e-stock"), tags: ["best", "new"].filter(t => $("e-t-" + t).checked), desc: $("e-desc").value.trim(), features: $("e-feat").value.split("\n").map(x => x.trim()).filter(Boolean), active: $("e-active").checked };
}
function editPrev() {
 if (!$("eform")) return;
 const d = readEdit(); S.draft = d;
 const off = d.mrp ? Math.round((1 - d.price / d.mrp) * 100) : 0;
 $("e-calc").textContent = d.price && d.mrp ? `${off}% off MRP for customers · resellers save ${Math.round((1 - d.ws / d.price) * 100)}% on retail · carton price (${d.moq * 4}+ pcs) ${inr(Math.round(d.ws * .93))}` : "";
 $("eprev").innerHTML = `<div class="pc">${art({ ...d, stock: d.stock }, {})}<span class="nm">${esc(d.name || "Product name")}</span><div class="pr"><b>${inr(d.price || 0)}</b><s>${inr(d.mrp || 0)}</s><span class="off">${off}% off</span></div><div class="ws">Reseller: ${inr(d.ws || 0)} from ${d.moq} pcs</div>${stockHTML(d)}</div>`;
}

function csvRow(r) { return r.map(v => { v = String(v ?? ""); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(","); }
function parseCSV(t) {
 const rows = []; let row = [], v = "", q = false;
 for (let i = 0; i < t.length; i++) { const c = t[i];
  if (q) { if (c === '"' && t[i + 1] === '"') { v += '"'; i++; } else if (c === '"') q = false; else v += c; }
  else if (c === '"') q = true; else if (c === "," || c === "\t") { row.push(v); v = ""; } else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; row.push(v); rows.push(row); row = []; v = ""; } else v += c; }
 if (v || row.length) { row.push(v); rows.push(row); }
 return rows.filter(r => r.some(x => x.trim()));
}
const BCOLS = [["sku", "id"], ["name", "name"], ["category", "cat"], ["mrp", "mrp"], ["retail_price", "price"], ["wholesale_price", "ws"], ["min_qty", "moq"], ["stock", "stock"], ["on_store", "active"]];
const exportCSV = () => [BCOLS.map(c => c[0]), ...P.map(p => BCOLS.map(([, k]) => k === "active" ? (p.active === false ? "no" : "yes") : p[k]))].map(csvRow).join("\n");
function diffCSV(text) {
 const rows = parseCSV(text); if (!rows.length) return { err: ["The file is empty."] };
 const h = rows[0].map(x => x.trim().toLowerCase()); const ix = Object.fromEntries(BCOLS.map(([c, k]) => [k, h.indexOf(c)]));
 if (ix.id < 0) return { err: ['The first row must have a "sku" column.'] };
 const ch = [], err = [], adds = [];
 rows.slice(1).forEach((r, n) => {
  const id = (r[ix.id] || "").trim().toUpperCase(); if (!id) return;
  const rec = {};
  for (const [, k] of BCOLS) { if (k === "id" || ix[k] < 0 || r[ix[k]] === undefined) continue; let v = r[ix[k]].trim(); if (v === "") continue;
   if (["mrp", "price", "ws", "moq", "stock"].includes(k)) { const num = Number(v.replace(/[₹,\s]/g, "")); if (!Number.isFinite(num) || num < 0) { err.push(`Row ${n + 2} (${id}): ${k === "ws" ? "wholesale price" : k} "${v}" is not a number`); continue; } v = num; }
   if (k === "active") v = !/^(no|n|false|0|hidden)$/i.test(v);
   if (k === "cat") { const c = C.find(c => c.id === v.toLowerCase() || c.name.toLowerCase() === v.toLowerCase()); if (!c) { err.push(`Row ${n + 2} (${id}): unknown category "${v}"`); continue; } v = c.id; }
   rec[k] = v; }
  const p = byId[id];
  if (!p) { if (rec.name && rec.price) adds.push({ id, rec }); else err.push(`Row ${n + 2}: ${id} is a new code, so it needs at least a name and retail price`); return; }
  Object.entries(rec).forEach(([k, v]) => { if (p[k] !== v && !(k === "active" && (p.active !== false) === v)) ch.push({ id, k, from: k === "active" ? (p.active !== false ? "yes" : "no") : p[k], to: k === "active" ? (v ? "yes" : "no") : v, v }); });
  const np = { ...p, ...rec }; if (np.price > np.mrp) err.push(`Row ${n + 2} (${id}): retail price is above MRP`); if (np.ws >= np.price) err.push(`Row ${n + 2} (${id}): wholesale price should be below retail`);
 });
 return { ch, err, adds };
}
const KL = { name: "Name", cat: "Category", mrp: "MRP", price: "Retail price", ws: "Wholesale price", moq: "Min qty", stock: "Stock", active: "On store" };
V.abulk = () => {
 const d = S.bulk;
 return `<div class="ahead"><div><h1>Bulk update</h1><p class="mut">Change hundreds of prices or stock levels at once with a spreadsheet.</p></div></div>
 <ol class="bsteps"><li><b>Export</b><span>Copy the product sheet and paste it into Excel or Google Sheets.</span></li><li><b>Edit</b><span>Change prices, stock or names. Add a row with a new code to add a product.</span></li><li><b>Import</b><span>Paste it back or upload the .csv, check the changes, then apply.</span></li></ol>
 <div class="agrid">
  <section class="apanel co"><h3>1. Export the product sheet</h3><p class="mut" style="font-size:14px">${P.length} products, ${BCOLS.length} columns. On the real admin this downloads as an Excel file.</p><textarea id="bexp" rows="8" readonly style="font-family:ui-monospace,monospace;font-size:13px">${esc(exportCSV())}</textarea><button class="btn" data-act="bcopy">Copy sheet</button></section>
  <section class="apanel co"><h3>2. Import your edited sheet</h3><label class="fld">Upload a .csv file<input type="file" id="bfile" accept=".csv,text/csv,.tsv,text/plain"></label><label class="fld">Or paste from Excel<textarea id="bin" rows="6" placeholder="Paste the rows here, including the header row" style="font-family:ui-monospace,monospace;font-size:13px">${esc(S.bulkText || "")}</textarea></label><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-act="bcheck">Check changes</button><button class="link" data-act="bsample">Try a sample edit</button></div></section>
 </div>
 ${d ? `<section class="apanel co" style="margin-top:20px"><h3>3. Review and apply</h3>
  ${d.err && d.err.length ? `<div class="note" style="color:var(--red)"><b>${d.err.length} problem${d.err.length === 1 ? "" : "s"} to fix first</b><ul style="margin:6px 0 0;padding-left:20px">${d.err.slice(0, 12).map(e => `<li>${esc(e)}</li>`).join("")}</ul></div>` : ""}
  ${d.ch ? `<p><b>${d.ch.length}</b> change${d.ch.length === 1 ? "" : "s"} to ${new Set(d.ch.map(c => c.id)).size} product${new Set(d.ch.map(c => c.id)).size === 1 ? "" : "s"}${d.adds.length ? `, and <b>${d.adds.length}</b> new product${d.adds.length === 1 ? "" : "s"}` : ""}.</p>
  ${d.ch.length ? `<div class="scroll"><table class="atab"><thead><tr><th>Code</th><th>Product</th><th>Field</th><th>Now</th><th>New</th></tr></thead><tbody>${d.ch.slice(0, 200).map(c => `<tr><td>${esc(c.id)}</td><td>${esc(byId[c.id].name)}</td><td>${KL[c.k]}</td><td><s class="mut">${esc(c.from)}</s></td><td><b>${esc(c.to)}</b></td></tr>`).join("")}</tbody></table></div>` : ""}
  ${d.adds.map(a => `<p class="note">New: <b>${esc(a.id)}</b> ${esc(a.rec.name)} at ${inr(a.rec.price)}</p>`).join("")}
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn red" data-act="bapply" ${(d.err && d.err.length) || !(d.ch.length || d.adds.length) ? "disabled" : ""}>Apply ${d.ch.length + d.adds.length} change${d.ch.length + d.adds.length === 1 ? "" : "s"} to the store</button><button class="btn ghost" data-act="bclear">Cancel</button></div>` : ""}
 </section>` : ""}`;
};

V.aorders = () => {
 const f = S.of ?? "open";
 const L = S.orders.filter(o => f === "all" || (f === "open" ? o.stage < 3 : o.stage === +f)).sort((a, b) => b.t - a.t);
 return `<div class="ahead"><div><h1>Orders</h1><p class="mut">${S.orders.length} orders · storefront orders appear here as soon as they're placed.</p></div></div>
 <div class="chips">${[["open", "Open"], ["0", "Placed"], ["1", "Packed"], ["2", "Shipped"], ["3", "Delivered"], ["all", "All"]].map(([v, l]) => `<button data-of="${v}" class="${String(f) === v ? "on" : ""}">${l} <span>${v === "all" ? S.orders.length : v === "open" ? S.orders.filter(o => o.stage < 3).length : S.orders.filter(o => o.stage === +v).length}</span></button>`).join("")}</div>
 <div style="display:grid;gap:14px">${L.length ? L.map(o => `<div class="ord apanel"><div class="top"><div><b>${esc(o.id)}</b> ${o.res ? '<span class="who">Reseller</span>' : ""} ${o.seed ? "" : '<span class="who" style="background:var(--blue);color:#fff">From the store</span>'}<div class="mut" style="font-size:14px">${esc(o.date)} · ${esc(o.name || "Customer")} · +91 ${esc(o.phone || "")} · ${esc(o.city || "")}</div></div><div style="text-align:right"><b class="disp" style="font-size:22px">${inr(o.total)}</b><div class="mut" style="font-size:13px">${esc(o.payLabel)}</div></div></div>
  <div class="mini">${(o.items || []).map(i => byId[i] ? art(byId[i], { tags: false }) : "").join("")}<span class="mut" style="font-size:14px;align-self:center">${o.count} pcs</span></div>
  <div class="track">${STAGES.map((s, i) => `<div class="${i <= o.stage ? "on" : ""}">${s}</div>`).join("")}</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap">${o.stage < 3 ? `<button class="btn" data-ostage="${esc(o.id)}">Mark ${STAGES[o.stage + 1].toLowerCase()}</button>` : '<span class="note ok">Delivered</span>'}${o.stage === 1 ? '<span class="mut" style="font-size:13px;align-self:center">Marking shipped books the courier and sends a WhatsApp update</span>' : ""}${o.res ? '<span class="mut" style="font-size:13px;align-self:center">GST invoice ready</span>' : ""}</div>
 </div>`).join("") : '<div class="empty"><h3>No orders here</h3></div>'}</div>`;
};

V.ares = () => {
 const A = (S.apps || []).slice().sort((a, b) => (a.status === "pending" ? 0 : 1) - (b.status === "pending" ? 0 : 1) || b.t - a.t);
 return `<div class="ahead"><div><h1>Reseller approvals</h1><p class="mut">Approved resellers see wholesale prices as soon as they log in.</p></div></div>
 <div style="display:grid;gap:14px">${A.map(a => `<div class="ord apanel"><div class="top"><div><b>${esc(a.name)}</b> <span class="who" style="${a.status === "approved" ? "background:#dff5e8;color:#10391f" : a.status === "rejected" ? "background:var(--line);color:var(--ink)" : ""}">${a.status === "pending" ? "Waiting" : a.status === "approved" ? "Approved" : "Declined"}</span><div class="mut" style="font-size:14px">${esc(a.owner)} · +91 ${esc(a.phone)} · applied ${fmtD(a.t)}</div></div></div>
  <table class="spec"><tbody><tr><td>Sells through</td><td>${esc(a.type)}</td></tr><tr><td>City</td><td>${esc(a.city)} ${esc(a.pin)}</td></tr><tr><td>GSTIN</td><td>${a.gst ? esc(a.gst) : '<span class="mut">Not given</span>'}</td></tr><tr><td>Expected monthly order</td><td>${esc(a.vol)}</td></tr></tbody></table>
  ${a.status === "pending" ? `<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-app="${esc(a.id)}" data-v="approved">Approve</button><button class="btn ghost" data-app="${esc(a.id)}" data-v="rejected">Decline</button></div>` : a.status === "approved" ? `<button class="link" data-app="${esc(a.id)}" data-v="pending" style="justify-self:start">Revoke approval</button>` : ""}
 </div>`).join("")}</div>`;
};

function adminRender(r) {
 if (!S.admin) return V.alogin();
 let b;
 if (r === "admin") b = V.adash();
 else if (r === "admin-products") b = V.aprods();
 else if (r === "admin-new") b = V.aedit(null);
 else if (r.startsWith("admin-edit-")) b = V.aedit(r.slice(11));
 else if (r === "admin-bulk") b = V.abulk();
 else if (r === "admin-orders") b = V.aorders();
 else if (r === "admin-resellers") b = V.ares();
 else b = V.adash();
 return adminShell(r, b);
}

/* ---------- chrome: header, cats, prototype bar ---------- */
function chrome() {
 const t = totals(), r = location.hash.slice(1) || "home";
 const u = S.user;
 $("hnav").innerHTML = `
  <a href="#reseller"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9l1-5h16l1 5M3 9h18v11H3zM9 20v-6h6v6"/></svg><span class="lbl">${isRes() ? "Wholesale" : "For shops"}</span></a>
  <a href="#account"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg><span class="lbl">${u ? esc(u.name || "Account") : "Log in"}</span>${isRes() ? '<span class="who">Reseller</span>' : ""}</a>
  <label class="skin" title="Colour theme"><span class="dot" aria-hidden="true"></span><span class="sr">Colour theme</span><select id="skinsel">${SKINS.filter(x => PICK.includes(x[0])).map(([k, n]) => `<option value="${k}" ${S.skin === k ? "selected" : ""}>${n}</option>`).join("")}</select></label>
  <a href="#cart" class="cartb"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h12l2-8H6.5"/></svg><span class="lbl">Cart</span><span class="cnt">${t.count}</span></a>`;
 $("catnav").innerHTML = C.map(c => `<a href="#c-${c.id}" class="${r === "c-" + c.id ? "on" : ""}">${esc(c.name)}</a>`).join("") + `<a href="#under-99" class="${r === "under-99" ? "on" : ""}">Under ₹99</a>`;
 const role = !u ? "guest" : u.role === "reseller" ? "reseller" : "customer";
 $("proto").innerHTML = `<b>Prototype</b>${S.demo ? `<span style="opacity:.75">View as</span>` + [["guest", "Guest"], ["customer", "Customer"], ["reseller", "Reseller"]].map(([k, l]) => `<button data-as="${k}" class="${role === k ? "on" : ""}">${l}</button>`).join("") : ""}<button data-act="toadmin">${location.hash.startsWith("#admin") ? "Storefront" : "Admin panel"}</button><button data-act="themes">Compare themes</button>${S.demo ? '<button data-act="reset" title="Reload the sample data for everyone">Reset</button>' : ""}`;
}

function render() {
 const r = location.hash.slice(1) || "home";
 let html;
 document.body.classList.toggle("is-admin", r.startsWith("admin"));
 if (r.startsWith("admin")) html = adminRender(r);
 else if (r === "home") html = V.home();
 else if (r === "shop") html = V.shop();
 else if (r === "under-99") html = V.under();
 else if (r.startsWith("c-")) html = V.cat(r.slice(2));
 else if (r.startsWith("fix-")) html = V.fix(+r.slice(4));
 else if (r.startsWith("p-")) html = V.product(r.slice(2));
 else if (r === "cart") html = V.cart();
 else if (r === "checkout") html = V.checkout();
 else if (r === "login") html = S.user && S.user.name ? V.account() : V.login();
 else if (r === "reseller") html = V.reseller();
 else if (r === "account") html = V.account();
 else if (r === "done") html = V.done();
 else if (r === "themes") html = V.themes();
 else html = V.home();
 if (!PICK.includes(S.skin) && !S.skinTry) S.skin = "maroon";
 document.documentElement.dataset.skin = S.skin;
 $("app").innerHTML = html;
 $("q").value = r === "shop" ? S.q : "";
 chrome(); save(); editPrev();
}
function go(h) { if (location.hash === "#" + h) render(); else location.hash = h; }
function after() { const n = S.next || "account"; S.next = null; go(n); }

/* ---------- events ---------- */
addEventListener("hashchange", () => { S.gal = 0; S.pq = null; render(); scrollTo(0, 0); });
$("sform").addEventListener("submit", e => { e.preventDefault(); S.q = $("q").value.trim(); go("shop"); });

document.addEventListener("click", e => {
 const b = e.target.closest("button,[data-act]"); if (!b) return;
 const d = b.dataset;
 if (d.add) { addCart(d.add, +d.q || 1); if (location.hash.startsWith("#p-") || location.hash === "#cart") render(); return; }
 if (d.buy) { addCart(d.buy, S.pq || 1); go("cart"); return; }
 if (d.gal) { S.gal = +d.gal; render(); return; }
 if (d.pq) { const p = byId[S.pid]; S.pq = Math.max(1, Math.min(p.stock || 1, S.pq + +d.pq)); render(); return; }
 if (d.cq) { const l = S.cart.find(x => x.id === d.cq); l.q = Math.max(1, Math.min(byId[d.cq].stock, l.q + +d.d)); render(); return; }
 if (d.rm) { S.cart = S.cart.filter(x => x.id !== d.rm); render(); return; }
 if (d.tab) { S.acctab = d.tab; render(); return; }
 if (d.adv) { act(() => api(`/api/orders/${encodeURIComponent(d.adv)}/advance`, { method: "POST" })); return; }
 if (d.as) { setRole(d.as); return; }
 if (d.ostage) { act(() => api(`/api/admin/orders/${encodeURIComponent(d.ostage)}/advance`, { method: "POST" }), { okMsg: r => `${r.id} marked ${r.label.toLowerCase()}` }); return; }
 if (d.app) { const a = S.apps.find(x => x.id === d.app); if (!a) return; act(() => api(`/api/admin/applications/${encodeURIComponent(d.app)}`, { method: "PATCH", body: { status: d.v } }), { okMsg: d.v === "approved" ? `${a.name} approved. Wholesale prices are on for them.` : d.v === "rejected" ? `${a.name} declined` : "Approval revoked" }); return; }
 if (d.of) { S.of = d.of; render(); return; }
 if (d.skinset) { S.skin = d.skinset; S.skinTry = !PICK.includes(d.skinset); go("home"); toast("Theme: " + SKINS.find(x => x[0] === d.skinset)[1]); return; }
 switch (d.act) {
  case "clearf": S.band = "all"; S.instock = false; S.sort = "pop"; S.q = ""; render(); break;
  case "pin": { const v = $("pin").value.trim(); const m = !/^\d{6}$/.test(v) ? '<p class="err">Enter a 6-digit pincode.</p>' : /^40[01]/.test(v) ? '<p class="note ok">Mumbai area: next-day express available, or pick up from the Mira Road store.</p>' : '<p class="note ok">Delivers in 3 to 5 working days. Free over ₹499.</p>'; $("pinr").innerHTML = m; break; }
  case "chgph": S.otpPhone = null; render(); break;
  case "resend": api("/api/auth/otp/request", { method: "POST", body: { phone: S.otpPhone } }).then(() => toast("New code sent. It's still 123456 here."), e => toast(e.message)); break;
  case "goLogin": S.next = d.next; go("login"); break;
  case "approve": act(() => api("/api/reseller/demo-approve", { method: "POST" }), { okMsg: "Approved. Wholesale prices are on." }); break;
  case "logout": S.otpPhone = null; api("/api/auth/logout", { method: "POST" }).finally(async () => { S.user = null; S.cart = []; pushedCart = null; await sync().catch(() => {}); go("home"); }); break;
  case "toOrders": S.acctab = "orders"; go("account"); break;
  case "themes": go("themes"); break;
  case "toadmin": go(location.hash.startsWith("#admin") ? "home" : "admin"); break;
  case "alogout": api("/api/admin/logout", { method: "POST" }).finally(async () => { S.admin = false; await sync().catch(() => {}); go("admin"); }); break;
  case "bcopy": { const v = $("bexp").value; $("bexp").select(); navigator.clipboard?.writeText(v).then(() => toast("Sheet copied. Paste it into Excel."), () => toast("Select the text and copy it")); break; }
  case "bcheck": S.bulkText = $("bin").value; S.bulk = diffCSV(S.bulkText); render(); break;
  case "bsample": { const rows = parseCSV(exportCSV()); rows.slice(1, 7).forEach((r, i) => { r[4] = String(Math.round(+r[4] * (i % 2 ? 0.9 : 1.1))); r[7] = String(+r[7] + 50); }); S.bulkText = rows.slice(0, 7).map(csvRow).join("\n") + "\nJM901,Silicone stretch lids set of 6,kitchen,399,199,108,6,120,yes"; S.bulk = diffCSV(S.bulkText); render(); break; }
  case "bapply": { const d2 = S.bulk; if (!d2) break; const by = {}; d2.ch.forEach(c => (by[c.id] = by[c.id] || {})[c.k] = c.v); const adds = d2.adds.map(a => ({ moq: 6, stock: 0, mrp: a.rec.price, ws: Math.round(a.rec.price * .55), cat: "household", ...a.rec, id: a.id, art: "box", tags: ["new"], features: [], desc: "", active: a.rec.active !== false })); b.disabled = true; act(() => api("/api/admin/products/bulk", { method: "POST", body: { changes: by, adds } }).then(r => { S.bulk = null; S.bulkText = ""; return r; }), { okMsg: r => `${r.applied} changes are live on the store` }).finally(() => { b.disabled = false; }); break; }
  case "bclear": S.bulk = null; render(); break;
  case "reset": b.disabled = true; api("/api/demo/reset", { method: "POST" }).then(() => { localStorage.removeItem(UI_KEY); localStorage.setItem(UI_KEY, JSON.stringify({ skin: S.skin })); location.hash = "home"; location.reload(); }, e => { b.disabled = false; toast(e.message); }); return;
  case "_x": save(); go("home"); toast("Prototype reset"); break;
 }
});
document.addEventListener("change", e => {
 const t = e.target;
 if (t.name === "band") { S.band = t.value; render(); }
 else if (t.id === "instock") { S.instock = t.checked; render(); }
 else if (t.dataset.inl) { const v = +t.value; if (!(v >= 0) || t.value === "") return; const id = t.dataset.inl; saveProd(id, { [t.dataset.f]: v }).then(() => { t.classList.add("saved"); toast(`${id} updated, live on the store`); }, e => { toast(e.message); t.value = byId[id][t.dataset.f]; }); }
 else if (t.dataset.act2) { const on = t.checked; act(() => saveProd(t.dataset.act2, { active: on }), { okMsg: on ? "Showing on the store" : "Hidden from the store" }); }
 else if (t.id === "af-cat" || t.id === "af-st") { S.af = { ...(S.af || {}), [t.id.slice(3)]: t.value }; render(); }
 else if (t.id === "bfile" && t.files[0]) { t.files[0].text().then(x => { S.bulkText = x; S.bulk = diffCSV(x); render(); }); }
 else if (t.id === "skinsel") { S.skin = t.value; S.skinTry = false; render(); toast("Theme: " + SKINS.find(x => x[0] === t.value)[1]); }
 else if (t.id === "sort") { S.sort = t.value; render(); }
 else if (t.name === "deliv") { S.deliv = t.value; keepAddr(); render(); }
 else if (t.name === "pay") { S.pay = t.value; keepAddr(); render(); }
});
document.addEventListener("input", e => {
 const t = e.target;
 if (t.closest && t.closest("#eform")) editPrev();
 if (t.id === "af-q") { S.af = { ...(S.af || {}), q: t.value }; const pos = t.selectionStart; render(); const n = $("af-q"); n.focus(); n.setSelectionRange(pos, pos); }
});
// Pick up changes made on other devices (or by staff) when this tab comes back into view.
document.addEventListener("visibilitychange", () => {
 if (document.visibilityState !== "visible") return;
 const a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
 sync().then(render, () => {});
});
function keepAddr() { if (!$("a-name")) return; S.addr = { name: $("a-name").value, pin: $("a-pin").value, line: $("a-line").value, city: $("a-city").value, state: $("a-state").value, gst: $("a-gst") ? $("a-gst").value : "" }; }
document.addEventListener("submit", e => {
 const f = e.target; if (f.id === "sform") return;
 e.preventDefault();
 if (f.id === "phform") { const v = $("ph").value.replace(/\D/g, ""); if (!/^[6-9]\d{9}$/.test(v)) { $("perr").textContent = "Enter a 10-digit Indian mobile number."; return; } api("/api/auth/otp/request", { method: "POST", body: { phone: v } }).then(() => { S.otpPhone = v; render(); $("otp")?.focus(); }, e => { $("perr").textContent = e.message; }); }
 else if (f.id === "otpform") { api("/api/auth/otp/verify", { method: "POST", body: { phone: S.otpPhone, code: $("otp").value.trim() } }).then(async r => { S.otpPhone = null; await sync({ mergeLocalCart: true }); if (r.user.name) { toast("You're logged in"); after(); } else { render(); $("nm")?.focus(); } }, e => { $("perr").textContent = e.message; }); }
 else if (f.id === "nameform") { api("/api/me", { method: "PATCH", body: { name: $("nm").value.trim() } }).then(async () => { await sync(); toast("You're logged in"); after(); }, e => toast(e.message)); }
 else if (f.id === "resform") { const biz = { owner: $("r-name").value, name: $("r-biz").value, type: $("r-type").value, city: $("r-city").value, pin: $("r-pin").value, gst: $("r-gst").value, vol: $("r-vol").value }; S.biz = biz; act(() => api("/api/reseller/apply", { method: "POST", body: biz }), { okMsg: "Application sent" }).then(r => { if (r) scrollTo(0, 0); }); }
 else if (f.id === "aform") { api("/api/admin/login", { method: "POST", body: { email: $("aem").value.trim(), password: $("apw").value } }).then(async () => { await sync(); render(); }, e => { $("aerr").textContent = e.message; }); }
 else if (f.id === "eform") {
  const d = readEdit();
  if (!d.name) { $("eerr").textContent = "Add a product name."; return; }
  if (!(d.mrp > 0 && d.price > 0 && d.ws > 0)) { $("eerr").textContent = "Fill in MRP, retail and wholesale prices."; return; }
  if (d.price > d.mrp) { $("eerr").textContent = "Retail price can't be above MRP."; return; }
  if (d.ws >= d.price) { $("eerr").textContent = "Wholesale price should be below the retail price."; return; }
  const { id, ...ch } = d; const isNew = !!f.dataset.new;
  saveProd(id, ch, isNew).then(async () => { S.draft = null; await sync(); toast(isNew ? `${id} added to the store` : "Saved. It's live on the store."); go("admin-products"); }, e => { $("eerr").textContent = e.message; });
 }
 else if (f.id === "coform") {
  keepAddr(); const a = S.addr;
  if (!a.name || !a.line || !a.city || !/^\d{6}$/.test(a.pin)) { $("coerr").textContent = "Fill in the address with a 6-digit pincode."; return; }
  const btn = f.querySelector('[type="submit"]'); btn.disabled = true;
  api("/api/orders", { method: "POST", body: { lines: S.cart, addr: a, deliv: S.deliv, pay: S.pay } }).then(async r => {
   S.lastOrder = withDates([r.order])[0]; S.cart = []; pushedCart = JSON.stringify([]);
   await sync(); go("done");
  }, e => { btn.disabled = false; $("coerr").textContent = e.message; });
 }
});
function setRole(k) {
 S.otpPhone = null;
 api("/api/auth/demo", { method: "POST", body: { as: k } }).then(async () => {
  S.user = null; pushedCart = null;
  await sync({ mergeLocalCart: true });
  toast(k === "reseller" ? "Viewing as an approved reseller" : k === "customer" ? "Viewing as a logged-in customer" : "Viewing as a guest");
  render();
 }, e => toast(e.message));
}

export async function start() {
 load();
 document.documentElement.dataset.skin = S.skin;
 $("app").innerHTML = '<section class="band"><div class="wrap"><p class="mut">Loading the store…</p></div></section>';
 try { await sync(); } catch (e) {
  $("app").innerHTML = `<section class="band"><div class="wrap"><div class="empty"><h2>Can't reach the store server</h2><p class="mut">${esc(e.message)}</p><button class="btn" onclick="location.reload()">Try again</button></div></div></section>`;
  return;
 }
 render();
}
