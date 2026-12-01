const path = require("path");
const { randomUUID } = require("node:crypto");
require("dotenv").config({ path: path.join(__dirname, ".env") });
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { initDb } = require("./db");
const optionalAuth = require("./middleware/optionalAuth");
const User = require("./models/User");
const {
  sendOrderEmails,
  sendContactEmails,
  sendProductInquiryEmails,
} = require("./services/emailService");

const app = express();
app.disable("x-powered-by");

const production = process.env.NODE_ENV === "production";
const extraOrigins = (production ? "" : process.env.CORS_ORIGIN || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const allowedOrigins = Array.from(new Set([
  "https://pureprotocols.com",
  "https://www.pureprotocols.com",
  ...(!production ? ["http://localhost:3000", "http://localhost:5173"] : []),
  ...extraOrigins,
]));

app.use(helmet());
app.use((req, res, next) => {
  if (req.headers.origin && !allowedOrigins.includes(req.headers.origin)) {
    return res.status(403).json({ error: "Origin not permitted" });
  }
  next();
});

app.use(cors({
  origin: function (origin, callback) {
    return callback(null, Boolean(origin && allowedOrigins.includes(origin)));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "x-auth-token"],
}));

app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50, // Reduced max requests for better security
  message: "Too many requests from this IP, please try again after 15 minutes",
  standardHeaders: true,
  legacyHeaders: false,
});

const paymentMethods = new Set(["zelle", "cashapp", "crypto", "western-union", "e-transfer", "bank-transfer"]);
const isText = (value, max) => typeof value === "string" && value.trim().length > 0 && value.length <= max;

// Order Notification Route (Supports both guest and authenticated checkouts)
app.post("/api/order", limiter, optionalAuth, async (req, res) => {
  const { formData, items, total, paymentMethod } = req.body || {};

  if (!formData || !isText(formData.email, 254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ||
      !["firstName", "lastName", "phone", "address", "city", "state", "zip"].every((key) => isText(formData[key], 250)) ||
      !Array.isArray(items) || items.length === 0 || items.length > 100 ||
      !items.every((item) => item && isText(item.name, 500) && Number.isSafeInteger(item.quantity) &&
        item.quantity > 0 && item.quantity <= 1000 && typeof item.price === "number" &&
        Number.isFinite(item.price) && item.price >= 0) ||
      typeof total !== "number" || !Number.isFinite(total) || total <= 0 || !paymentMethods.has(paymentMethod)) {
    return res.status(400).json({ error: "Invalid order details." });
  }

  const resolvedOrderId = `PROTO-${randomUUID().toUpperCase()}`;
  const subtotalCents = items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0);
  // Match the existing checkout tax calculation. Catalog prices still need a server-side source.
  const numericTotal = (subtotalCents + Math.round(subtotalCents * 0.08)) / 100;
  if (!Number.isFinite(numericTotal) || Math.abs(numericTotal - total) > 0.005) {
    return res.status(400).json({ error: "Order totals do not match." });
  }
  let saved = false;

  // Save order to authenticated user profile without blocking emails if DB fails
  if (req.user && req.user.id) {
    try {
      const user = await User.findById(req.user.id);
      if (user) {
        user.orders.push({
          orderId: resolvedOrderId,
          items,
          total: numericTotal,
          paymentMethod,
          shippingDetails: formData,
          date: new Date(),
        });
        await user.save();
        saved = true;
      } else {
        return res.status(401).json({ error: "Account is unavailable." });
      }
    } catch (dbErr) {
      console.error("Order persistence failed.");
      return res.status(503).json({ error: "Unable to save your order." });
    }
  }

  const emailResult = await sendOrderEmails({
    orderId: resolvedOrderId,
    formData,
    items,
    total: numericTotal,
    paymentMethod,
  }).catch(() => null);
  if (!saved && !emailResult?.admin?.ok) {
    return res.status(503).json({ error: "Unable to submit your order." });
  }

  return res.status(200).json({
    message: "Order processed successfully",
    orderId: resolvedOrderId,
    status: "pending_payment",
    instructionsSent: Boolean(emailResult?.customer?.ok),
  });
});

// Contact Form Route
app.post("/api/contact", limiter, async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  const emailResult = await sendContactEmails({
    name,
    email,
    subject: subject || "General Inquiry",
    message,
  });

  return res.status(200).json({
    message: "Contact inquiry sent successfully",
    emailResult,
  });
});

// Product Inquiry Route
app.post("/api/product-inquiry", limiter, async (req, res) => {
  const { productName, name, email, question } = req.body || {};

  if (!productName || !name || !email || !question) {
    return res.status(400).json({ error: "Product name, name, email, and question are required." });
  }

  const emailResult = await sendProductInquiryEmails({
    productName,
    name,
    email,
    question,
  });

  return res.status(200).json({
    message: "Product inquiry sent successfully",
    emailResult,
  });
});

app.get("/", (req, res) => {
  res.send("PureProtocol Backend is running!");
});

app.use("/api/auth", require("./routes/auth"));

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.parse.failed") return res.status(400).json({ error: "Invalid request body." });
  if (error.type === "entity.too.large") return res.status(413).json({ error: "Request body too large." });
  console.error("Unhandled API request failure.");
  return res.status(500).json({ error: "Unable to complete the request." });
});

if (require.main === module) {
  const port = process.env.PORT || 4242;
  initDb()
    .then(() => app.listen(port, () => console.log(`Node server listening on port ${port}!`)))
    .catch(() => {
      console.error("Database initialization failed.");
      process.exitCode = 1;
    });
}

module.exports = app;
