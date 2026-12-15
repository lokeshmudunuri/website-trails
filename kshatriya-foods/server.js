"use strict";

/* ------------------------------------------------------------------
   KSHATRIYA FOODS — zero-dependency Node storefront server
   - serves the one-page frontend from /public
   - exposes a small REST API for content, catalogue, coupons,
     orders, festive enquiries and newsletter signups
   - persists submissions to /data/store/*.json
------------------------------------------------------------------- */

const http = require("node:http");
const fs = require("node:fs");
const fsp = fs.promises;
const path = require("node:path");
const zlib = require("node:zlib");
const crypto = require("node:crypto");

const {
  content,
  products,
  categories,
  offers,
  getProduct,
  computeTotals,
  catalogError,
} = require("./data/catalog");

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";
const PUBLIC_DIR = path.join(__dirname, "public");
const STORE_DIR = path.join(__dirname, "data", "store");
const FILES = {
  orders: path.join(STORE_DIR, "orders.json"),
  enquiries: path.join(STORE_DIR, "enquiries.json"),
  subscribers: path.join(STORE_DIR, "subscribers.json"),
  carts: path.join(STORE_DIR, "carts.json"),
};

/**
 * Absolute site origin used for canonical/OpenGraph tags. Set SITE_URL at deploy
 * time (e.g. https://kshatriyafoodsbhimavaram.com); it is substituted into the
 * HTML at startup so the markup stays a plain static file in the repository.
 */
const SITE_URL = String(process.env.SITE_URL || "").trim().replace(/\/+$/, "");
const PUBLIC_URL = SITE_URL || "";

/** Maximum body accepted for static responses; anything larger is streamed raw. */
const COMPRESS_CACHE_LIMIT = 6 * 1024 * 1024;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

/**
 * Security headers applied to every response.
 *
 * The frontend is a single static document with no third-party origins, so the
 * CSP can stay tight. 'unsafe-inline' is required for style only: the markup
 * carries inline style attributes (e.g. the before/after wipe panel) and the
 * app sets element styles at runtime. No inline <script> is executed.
 */
function securityHeaders(req) {
  const headers = {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "DENY",
    "Cross-Origin-Opener-Policy": "same-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    "Content-Security-Policy": [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "img-src 'self' data:",
      "font-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "script-src 'self'",
      "connect-src 'self'",
      "manifest-src 'self'",
      // Only meaningful (and only safe) once the site is actually served over TLS.
      ...(String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim() === "https"
        ? ["upgrade-insecure-requests"]
        : []),
    ].join("; "),
  };

  // Only assert HSTS when the request actually arrived over TLS — sending it
  // from a plain-HTTP dev server would poison localhost for the developer.
  const proto = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim();
  if (proto === "https") {
    headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains";
  }
  return headers;
}

const rateBuckets = new Map();

function log(method, url, status, started) {
  const ms = Date.now() - started;
  console.log(`${method} ${url} -> ${status} (${ms}ms)`);
}

async function ensureStore() {
  await fsp.mkdir(STORE_DIR, { recursive: true });
  for (const file of Object.values(FILES)) {
    try {
      await fsp.access(file);
    } catch {
      await fsp.writeFile(file, "[]\n", "utf8");
    }
  }
}

let writeQueue = Promise.resolve();

function appendRecord(file, record) {
  writeQueue = writeQueue.then(async () => {
    let list = [];
    try {
      list = JSON.parse(await fsp.readFile(file, "utf8")) || [];
    } catch {
      list = [];
    }
    list.push(record);
    await fsp.writeFile(file, `${JSON.stringify(list, null, 2)}\n`, "utf8");
    return record;
  });
  return writeQueue;
}

async function readStoreList(file) {
  try {
    const parsed = JSON.parse(await fsp.readFile(file, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function mutateStoreList(file, mutator) {
  writeQueue = writeQueue.then(async () => {
    const list = await readStoreList(file);
    const result = await mutator(list);
    await fsp.writeFile(file, `${JSON.stringify(list, null, 2)}\n`, "utf8");
    return result;
  });
  return writeQueue;
}

function sanitizeCartLines(items) {
  if (!Array.isArray(items)) return [];
  const merged = [];
  for (const line of items.slice(0, 40)) {
    const product = getProduct(line && (line.productId || line.slug));
    if (!product) continue;
    const variant =
      product.variants.find((v) => v.id === (line && line.variantId)) ||
      product.variants[0];
    if (!variant || variant.stock === 0) continue;
    const qty = Math.max(1, Math.min(20, Number(line && line.qty) || 1));
    const existing = merged.find(
      (entry) => entry.productId === product.id && entry.variantId === variant.id
    );
    if (existing) existing.qty = Math.min(20, existing.qty + qty);
    else merged.push({ productId: product.id, variantId: variant.id, qty });
  }
  return merged;
}

function sanitizeBoxLines(items) {
  if (!Array.isArray(items)) return [];
  const box = [];
  for (const entry of items.slice(0, 10)) {
    const product = getProduct(entry && (entry.productId || entry.slug));
    if (!product) continue;
    const variant =
      product.variants.find((v) => v.id === (entry && entry.variantId)) ||
      product.variants[0];
    if (!variant || variant.stock === 0) continue;
    if (box.filter((b) => b.productId === product.id).length >= 2) continue;
    box.push({ productId: product.id, variantId: variant.id });
  }
  return box;
}

function mergeCartAndBox(cart, box) {
  const merged = sanitizeCartLines(cart);
  if (merged.length) return merged;
  return sanitizeCartLines(box.map((entry) => ({ ...entry, qty: 1 })));
}

function computeSessionTotals(session) {
  const effectiveItems = mergeCartAndBox(session.cart, session.box);
  if (!effectiveItems.length) {
    return {
      items: [],
      subtotal: 0,
      giftBoxSubtotal: 0,
      discount: 0,
      shipping: 0,
      total: 0,
      coupon: null,
      freeShippingThreshold: content.shipping.freeShippingThreshold,
      isLocal: String(session.pincode || "").trim().startsWith(content.shipping.localPincodePrefix),
    };
  }
  try {
    return computeTotals({
      items: effectiveItems,
      couponCode: session.couponCode || "",
      pincode: session.pincode || "",
    });
  } catch {
    return computeTotals({
      items: effectiveItems,
      couponCode: "",
      pincode: session.pincode || "",
    });
  }
}

function rateLimit(ip, bucket, limit, windowMs) {
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || entry.reset < now) {
    rateBuckets.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}

function readBody(req, limit = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(catalogError("Request body is too large.", 413));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(catalogError("Please send valid JSON.", 400));
      }
    });
    req.on("error", reject);
  });
}

function sendJson(req, res, status, payload, cache = "no-store") {
  let body = Buffer.from(JSON.stringify(payload));
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": cache,
    ...securityHeaders(req),
  };
  const encoding = body.length > 1024 ? pickEncoding(req.headers["accept-encoding"]) : "";
  if (encoding) {
    body =
      encoding === "br"
        ? zlib.brotliCompressSync(body, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 } })
        : zlib.gzipSync(body);
    headers["Content-Encoding"] = encoding;
    headers.Vary = "Accept-Encoding";
  }
  headers["Content-Length"] = body.length;
  res.writeHead(status, headers);
  res.end(req.method === "HEAD" ? undefined : body);
}

function sendError(req, res, error) {
  const status = Number(error.status) || 500;
  if (status >= 500) console.error(error);
  sendJson(req, res, status, {
    ok: false,
    error: status >= 500 ? "Something went wrong on our side." : error.message,
  });
}

const clean = (value, max = 200) =>
  String(value ?? "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

const isPhone = (value) => /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(String(value).replace(/[\s-]/g, ""));
const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value));
const isPincode = (value) => /^\d{6}$/.test(String(value));

function pickProducts(url) {
  const params = url.searchParams;
  const category = clean(params.get("category"), 60);
  const query = clean(params.get("q"), 80).toLowerCase();
  const sort = clean(params.get("sort"), 30);
  const limit = Math.min(100, Math.max(1, Number(params.get("limit")) || 100));
  let list = [...products];

  if (category && category !== "all") {
    list = list.filter((product) => product.category === category);
  }
  if (query) {
    list = list.filter((product) =>
      `${product.name} ${product.telugu} ${product.shortDescription} ${product.categoryName}`
        .toLowerCase()
        .includes(query)
    );
  }
  if (params.get("featured") === "true") {
    list = list.filter((product) => product.featured);
  }
  if (params.get("hero") === "true") {
    list = list.filter((product) => product.hero);
  }
  if (params.get("reel") === "true") {
    list = list.filter((product) => product.reel);
  }

  if (sort === "price-asc") list.sort((a, b) => a.fromPrice - b.fromPrice);
  else if (sort === "price-desc") list.sort((a, b) => b.fromPrice - a.fromPrice);
  else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === "rating") list.sort((a, b) => b.rating - a.rating);

  return list.slice(0, limit);
}

async function handleApi(req, res, url, ip) {
  const pathname = url.pathname;

  if (req.method === "GET" && pathname === "/api/health") {
    return sendJson(req, res, 200, {
      ok: true,
      service: "kshatriya-foods",
      time: new Date().toISOString(),
      uptime: Math.round(process.uptime()),
    });
  }

  if (req.method === "GET" && pathname === "/api/content") {
    return sendJson(req, res, 200, { ok: true, ...content }, "public, max-age=60");
  }

  if (req.method === "GET" && pathname === "/api/products") {
    const list = pickProducts(url);
    return sendJson(
      req,
      res,
      200,
      { ok: true, count: list.length, products: list },
      "public, max-age=60"
    );
  }

  if (req.method === "GET" && pathname.startsWith("/api/products/")) {
    const slug = clean(decodeURIComponent(pathname.split("/").pop()), 120);
    const product = getProduct(slug);
    if (!product) return sendJson(req, res, 404, { ok: false, error: "Product not found." });
    return sendJson(req, res, 200, { ok: true, product }, "public, max-age=60");
  }

  if (req.method === "GET" && pathname === "/api/categories") {
    return sendJson(req, res, 200, { ok: true, categories }, "public, max-age=60");
  }

  if (req.method === "GET" && pathname === "/api/offers") {
    return sendJson(req, res, 200, { ok: true, offers }, "public, max-age=60");
  }

  if (req.method === "GET" && pathname === "/api/cart") {
    const sessionId = clean(url.searchParams.get("sessionId") || req.headers["x-session-id"], 80);
    if (!sessionId) {
      return sendJson(req, res, 200, {
        ok: true,
        cart: [],
        box: [],
        couponCode: "",
        pincode: "",
        totals: computeSessionTotals({ cart: [], box: [], couponCode: "", pincode: "" }),
      });
    }
    const list = await readStoreList(FILES.carts);
    const session = list.find((entry) => entry.sessionId === sessionId) || {
      sessionId,
      cart: [],
      box: [],
      couponCode: "",
      pincode: "",
    };
    const totals = computeSessionTotals(session);
    return sendJson(req, res, 200, {
      ok: true,
      sessionId,
      cart: session.cart || [],
      box: session.box || [],
      couponCode: totals.coupon ? totals.coupon.code : "",
      pincode: session.pincode || "",
      totals,
    });
  }

  if (req.method === "POST" && pathname === "/api/cart") {
    const body = await readBody(req);
    const sessionId = clean(body.sessionId || req.headers["x-session-id"], 80);
    if (!sessionId) throw catalogError("Missing sessionId.");
    const cart = sanitizeCartLines(body.cart);
    const box = sanitizeBoxLines(body.box);
    const couponCode = clean(body.couponCode, 40).toUpperCase();
    const pincode = clean(body.pincode, 6);
    const now = new Date().toISOString();

    const saved = await mutateStoreList(FILES.carts, (list) => {
      const idx = list.findIndex((entry) => entry.sessionId === sessionId);
      const record = {
        sessionId,
        cart,
        box,
        couponCode,
        pincode,
        updatedAt: now,
      };
      if (idx >= 0) list[idx] = record;
      else list.push(record);
      return record;
    });

    const totals = computeSessionTotals(saved);
    return sendJson(req, res, 200, {
      ok: true,
      sessionId,
      cart: saved.cart,
      box: saved.box,
      couponCode: totals.coupon ? totals.coupon.code : "",
      pincode: saved.pincode,
      totals,
    });
  }

  if (req.method === "POST" && pathname === "/api/coupon") {
    if (!rateLimit(ip, "coupon", 30, 60_000)) {
      return sendJson(req, res, 429, { ok: false, error: "Too many attempts. Try again in a minute." });
    }
    const body = await readBody(req);
    const totals = computeTotals({
      items: body.items,
      couponCode: body.code,
      pincode: body.pincode,
    });
    return sendJson(req, res, 200, {
      ok: true,
      coupon: totals.coupon,
      totals,
    });
  }

  if (req.method === "POST" && pathname === "/api/orders") {
    if (!rateLimit(ip, "orders", 12, 60_000)) {
      return sendJson(req, res, 429, { ok: false, error: "Too many order attempts. Please call us." });
    }
    const body = await readBody(req);
    const customer = body.customer || {};
    const name = clean(customer.name, 80);
    const phone = clean(customer.phone, 20);
    const email = clean(customer.email, 120);
    const address = clean(customer.address, 240);
    const city = clean(customer.city, 80);
    const state = clean(customer.state, 80);
    const pincode = clean(customer.pincode, 6);
    const paymentMethod = clean(body.paymentMethod, 20) || "cod";
    const notes = clean(body.notes, 500);

    if (name.length < 2) throw catalogError("Please enter your full name.");
    if (!isPhone(phone)) throw catalogError("Please enter a valid 10-digit mobile number.");
    if (email && !isEmail(email)) throw catalogError("Please enter a valid email address.");
    if (address.length < 5) throw catalogError("Please enter your delivery address.");
    if (!city) throw catalogError("Please enter your city.");
    if (!state) throw catalogError("Please enter your state.");
    if (!isPincode(pincode)) throw catalogError("Please enter a valid 6-digit pincode.");
    if (!["cod", "upi", "card"].includes(paymentMethod)) {
      throw catalogError("Please choose a payment method.");
    }

    const sessionId = clean(body.sessionId || req.headers["x-session-id"], 80);
    let orderItems = Array.isArray(body.items) ? body.items : [];
    let orderBox = sanitizeBoxLines(body.box);
    if (!orderItems.length && sessionId) {
      const carts = await readStoreList(FILES.carts);
      const session = carts.find((entry) => entry.sessionId === sessionId);
      if (session) {
        orderItems = mergeCartAndBox(session.cart, session.box);
        if (!orderBox.length) orderBox = sanitizeBoxLines(session.box);
      }
    }

    const totals = computeTotals({
      items: orderItems,
      couponCode: body.couponCode,
      pincode,
    });

    const now = new Date();
    const order = {
      id: `KF-${now.getFullYear()}-${crypto.randomInt(10000, 99999)}`,
      createdAt: now.toISOString(),
      status: "requested",
      sessionId: sessionId || null,
      paymentMethod,
      customer: { name, phone, email, address, city, state, pincode },
      notes,
      items: totals.items,
      pantryBox: orderBox,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
      coupon: totals.coupon,
      statusHistory: [{ status: "requested", at: now.toISOString() }],
    };

    await appendRecord(FILES.orders, order);
    if (sessionId) {
      await mutateStoreList(FILES.carts, (list) => {
        const idx = list.findIndex((entry) => entry.sessionId === sessionId);
        if (idx >= 0) list.splice(idx, 1);
      });
    }
    return sendJson(req, res, 201, {
      ok: true,
      order: {
        id: order.id,
        createdAt: order.createdAt,
        status: order.status,
        items: order.items,
        subtotal: order.subtotal,
        discount: order.discount,
        shipping: order.shipping,
        total: order.total,
        paymentMethod: order.paymentMethod,
        customer: {
          name: order.customer.name,
          city: order.customer.city,
          pincode: order.customer.pincode,
        },
      },
    });
  }

  if (req.method === "GET" && pathname.startsWith("/api/orders/")) {
    const id = clean(decodeURIComponent(pathname.split("/").pop()), 40);
    let list = [];
    try {
      list = JSON.parse(await fsp.readFile(FILES.orders, "utf8")) || [];
    } catch {
      list = [];
    }
    const order = list.find((entry) => entry.id === id);
    if (!order) return sendJson(req, res, 404, { ok: false, error: "Order not found." });
    return sendJson(
      req,
      res,
      200,
      {
        ok: true,
        order: {
          id: order.id,
          createdAt: order.createdAt,
          status: order.status,
          items: order.items,
          subtotal: order.subtotal,
          discount: order.discount,
          shipping: order.shipping,
          total: order.total,
          paymentMethod: order.paymentMethod,
          statusHistory: order.statusHistory,
        },
      },
      "no-store"
    );
  }

  if (req.method === "POST" && pathname === "/api/enquiries") {
    if (!rateLimit(ip, "enquiries", 10, 60_000)) {
      return sendJson(req, res, 429, { ok: false, error: "Too many enquiries. Please call us." });
    }
    const body = await readBody(req);
    const name = clean(body.name, 80);
    const phone = clean(body.phone, 20);
    const occasion = clean(body.occasion, 60);
    const date = clean(body.date, 30);
    const boxes = Math.max(1, Math.min(500, Number(body.boxes) || 1));
    const pincode = clean(body.pincode, 6);
    const notes = clean(body.notes, 700);
    const preorder = clean(body.preorder, 300);

    if (name.length < 2) throw catalogError("Please enter your name.");
    if (!isPhone(phone)) throw catalogError("Please enter a valid mobile number.");
    if (!occasion) throw catalogError("Please choose an occasion.");
    if (!date) throw catalogError("Please choose a delivery date.");
    if (pincode && !isPincode(pincode)) throw catalogError("Please enter a valid 6-digit pincode.");

    const now = new Date();
    const enquiry = {
      id: `KF-E-${now.getFullYear()}-${crypto.randomInt(1000, 9999)}`,
      createdAt: now.toISOString(),
      status: "new",
      name,
      phone,
      occasion,
      date,
      boxes,
      pincode,
      notes,
      preorder,
    };

    await appendRecord(FILES.enquiries, enquiry);
    return sendJson(req, res, 201, {
      ok: true,
      enquiry: {
        id: enquiry.id,
        status: enquiry.status,
        createdAt: enquiry.createdAt,
        occasion,
        date,
        boxes,
      },
    });
  }

  if (req.method === "POST" && pathname === "/api/subscribe") {
    if (!rateLimit(ip, "subscribe", 8, 60_000)) {
      return sendJson(req, res, 429, { ok: false, error: "Please try again in a minute." });
    }
    const body = await readBody(req);
    const email = clean(body.email, 120).toLowerCase();
    if (!isEmail(email)) throw catalogError("Please enter a valid email address.");

    let list = [];
    try {
      list = JSON.parse(await fsp.readFile(FILES.subscribers, "utf8")) || [];
    } catch {
      list = [];
    }
    if (list.some((entry) => entry.email === email)) {
      return sendJson(req, res, 200, { ok: true, message: "You are already on the list." });
    }
    const record = {
      id: crypto.randomUUID(),
      email,
      createdAt: new Date().toISOString(),
    };
    await appendRecord(FILES.subscribers, record);
    return sendJson(req, res, 201, { ok: true, message: "Welcome to the family." });
  }

  return sendJson(req, res, 404, { ok: false, error: "API route not found." });
}

function safeStaticPath(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const relative = decoded === "/" ? "index.html" : decoded.replace(/^\/+/, "");
  const absolute = path.resolve(PUBLIC_DIR, relative);
  const root = path.resolve(PUBLIC_DIR);
  if (absolute !== root && !absolute.startsWith(root + path.sep)) return null;
  return absolute;
}

function shouldCompress(contentType) {
  return /^(text\/|application\/(json|javascript|xml|manifest)|image\/svg)/.test(contentType);
}

/**
 * Compressed payload cache.
 *
 * gzipSync/brotliCompressSync block the event loop, and the old code re-ran them
 * on every single request. Keying by path + mtime + encoding means each file is
 * compressed at most once per change, which matters a lot on a small VPS.
 */
const compressedCache = new Map();

function cacheKey(file, stat, encoding) {
  return `${file}|${stat.size}|${Math.floor(stat.mtimeMs)}|${encoding}`;
}

function pickEncoding(acceptHeader) {
  const accept = String(acceptHeader || "");
  if (/\bbr\b/.test(accept)) return "br";
  if (/\bgzip\b/.test(accept)) return "gzip";
  return "";
}

function compress(file, stat, body, encoding) {
  if (!encoding) return body;
  const key = cacheKey(file, stat, encoding);
  const hit = compressedCache.get(key);
  if (hit && hit.body) return hit.body;
  if (compressedCache.size > 400) compressedCache.clear();
  const compressed =
    encoding === "br"
      ? zlib.brotliCompressSync(body, {
          params: {
            [zlib.constants.BROTLI_PARAM_QUALITY]: 9,
            [zlib.constants.BROTLI_PARAM_SIZE_HINT]: body.length,
          },
        })
      : zlib.gzipSync(body, { level: 9 });
  compressedCache.set(key, { body: compressed });
  return compressed;
}

async function serveStatic(req, res, url) {
  const requested = safeStaticPath(url.pathname);
  if (!requested) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8", ...securityHeaders(req) });
    return res.end("Forbidden");
  }

  let file = requested;
  let isSpaFallback = false;
  try {
    const stat = await fsp.stat(file);
    if (stat.isDirectory()) file = path.join(file, "index.html");
  } catch {
    const ext = path.extname(url.pathname);
    if (!ext || ext === ".html") {
      file = path.join(PUBLIC_DIR, "index.html");
      isSpaFallback = true;
    } else {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", ...securityHeaders(req) });
      return res.end("Not found");
    }
  }

  try {
    const stat = await fsp.stat(file);
    if (!stat.isFile()) throw new Error("not a file");
    const ext = path.extname(file).toLowerCase();
    const contentType = MIME[ext] || "application/octet-stream";
    const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
    const headers = {
      "Content-Type": contentType,
      ETag: etag,
      "Last-Modified": stat.mtime.toUTCString(),
      // Asset filenames are stable across rebuilds (no content hash), so the
      // cache lifetime is bounded: a replaced photo reaches returning visitors
      // within a week rather than being pinned for a year. `stale-while-
      // revalidate` refreshes in the background so no request waits on it.
      "Cache-Control": url.pathname.startsWith("/assets/") || url.pathname.startsWith("/fonts/")
        ? "public, max-age=604800, stale-while-revalidate=86400"
        : "no-cache",
      ...securityHeaders(req),
    };

    const ifNoneMatch = String(req.headers["if-none-match"] || "");
    const notModified =
      ifNoneMatch &&
      ifNoneMatch
        .split(",")
        .some((tag) => tag.trim() === etag || tag.trim() === "*");
    if (notModified) {
      res.writeHead(304, headers);
      return res.end();
    }

    let body = await fsp.readFile(file);

    // Deploy-time canonical/OG origin, substituted without touching the repo copy.
    if (ext === ".html" && PUBLIC_URL && body.includes("__PUBLIC_URL__")) {
      body = Buffer.from(body.toString("utf8").replaceAll("__PUBLIC_URL__", PUBLIC_URL), "utf8");
    }

    const encoding =
      body.length > 1024 && body.length < COMPRESS_CACHE_LIMIT && shouldCompress(contentType)
        ? pickEncoding(req.headers["accept-encoding"])
        : "";
    if (encoding) {
      body = compress(file, stat, body, encoding);
      headers["Content-Encoding"] = encoding;
      headers.Vary = "Accept-Encoding";
    }

    headers["Content-Length"] = body.length;
    if (isSpaFallback) headers["X-Robots-Tag"] = "noindex";
    res.writeHead(200, headers);
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", ...securityHeaders(req) });
    res.end("Not found");
  }
}

/**
 * SEO files are generated rather than committed so they always describe the
 * origin this build is actually deployed to.
 */
function sendSeoFile(req, res, url) {
  const origin = PUBLIC_URL || `http://${req.headers.host || "localhost:3000"}`;
  const headers = {
    "Cache-Control": "public, max-age=3600",
    ...securityHeaders(req),
  };

  if (url.pathname === "/robots.txt") {
    const body = ["User-agent: *", "Allow: /", "Disallow: /api/", "", `Sitemap: ${origin}/sitemap.xml`, ""].join("\n");
    headers["Content-Type"] = "text/plain; charset=utf-8";
    headers["Content-Length"] = Buffer.byteLength(body);
    res.writeHead(200, headers);
    return res.end(req.method === "HEAD" ? undefined : body);
  }

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `  <url><loc>${origin}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>`,
    ...products.map(
      (product) =>
        `  <url><loc>${origin}/#product-${product.slug}</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>`
    ),
    "</urlset>",
    "",
  ].join("\n");
  headers["Content-Type"] = "application/xml; charset=utf-8";
  headers["Content-Length"] = Buffer.byteLength(body);
  res.writeHead(200, headers);
  return res.end(req.method === "HEAD" ? undefined : body);
}

const server = http.createServer(async (req, res) => {
  const started = Date.now();
  res.on("finish", () => log(req.method, req.url, res.statusCode, started));
  const ip =
    String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket.remoteAddress ||
    "unknown";

  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (url.pathname.startsWith("/api/")) {
      if (req.method === "OPTIONS") {
        res.writeHead(204, { Allow: "GET, HEAD, POST, OPTIONS" });
        return res.end();
      }
      if (!["GET", "HEAD", "POST"].includes(req.method)) {
        return sendJson(req, res, 405, { ok: false, error: "Method not allowed." });
      }
      return await handleApi(req, res, url, ip);
    }
    if (!["GET", "HEAD"].includes(req.method)) {
      res.writeHead(405, { Allow: "GET, HEAD" });
      return res.end("Method not allowed");
    }
    if (url.pathname === "/robots.txt" || url.pathname === "/sitemap.xml") {
      return sendSeoFile(req, res, url);
    }
    return await serveStatic(req, res, url);
  } catch (error) {
    return sendError(req, res, error);
  }
});

ensureStore()
  .then(() => {
    server.listen(PORT, HOST, () => {
      console.log("");
      console.log("  KSHATRIYA FOODS — storefront running");
      console.log(`  http://localhost:${PORT}`);
      console.log(`  ${products.length} products · ${categories.length} categories`);
      console.log(`  canonical origin: ${SITE_URL || "(unset — set SITE_URL before deploying)"}`);
      console.log("");
    });
  })
  .catch((error) => {
    console.error("Could not start server:", error);
    process.exit(1);
  });

function shutdown() {
  console.log("\nClosing the pantry...");
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 4000).unref();
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
