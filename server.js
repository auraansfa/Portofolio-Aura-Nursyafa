require("dotenv").config();

const path = require("path");
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const app = express();

const PORT = process.env.PORT || 3000;
const TO_EMAIL = process.env.TO_EMAIL;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM_EMAIL =
  process.env.FROM_EMAIL || "Portfolio Inquiry <onboarding@resend.dev>";
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

if (!TO_EMAIL || !RESEND_API_KEY) {
  console.error(
    "Missing TO_EMAIL or RESEND_API_KEY in .env. Copy .env.example to .env and fill it in.",
  );
  process.exit(1);
}

app.set("trust proxy", 1);
app.use(
  helmet({
    // The portfolio loads Tailwind CDN, Google Fonts, Font Awesome and inline scripts,
    // so the default CSP would block the page.
    contentSecurityPolicy: false,
  }),
);
app.use(express.json({ limit: "20kb" }));
app.use(
  cors((req, cb) => {
    const origin = req.header("Origin");
    let sameOrigin = false;
    try {
      sameOrigin = !!origin && new URL(origin).host === req.headers.host;
    } catch (_) {}

    // No Origin (curl, server-to-server), same-origin (page served by this server),
    // or an origin listed in ALLOWED_ORIGINS (e.g. Live Server)
    if (!origin || sameOrigin || ALLOWED_ORIGINS.includes(origin)) {
      return cb(null, { origin: true });
    }
    return cb(new Error("Origin not allowed"));
  }),
);

// ---------------------------------------------------------------------------
// Static files (only the public folders, never the project root, so .env is safe)
// ---------------------------------------------------------------------------
app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/js", express.static(path.join(__dirname, "js")));
app.use("/src", express.static(path.join(__dirname, "src")));
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));

// ---------------------------------------------------------------------------
// Inquiry endpoint
// ---------------------------------------------------------------------------
const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    error: "Terlalu banyak pengiriman. Coba lagi dalam beberapa menit.",
  },
});

const ALLOWED_SERVICES = [
  "AI Workflow Automation",
  "AI Agent Development",
  "Business Process Automation",
  "Document Processing Automation",
  "Telegram & WhatsApp Automation",
  "Custom AI Solutions",
];

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const clean = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post("/api/inquiry", inquiryLimiter, async (req, res) => {
  const name = clean(req.body.name, 100);
  const email = clean(req.body.email, 150);
  const business = clean(req.body.business, 150);
  const service = clean(req.body.service, 100);
  const problem = clean(req.body.problem, 3000);

  if (!name || !email || !business || !service || !problem) {
    return res
      .status(400)
      .json({ ok: false, error: "Semua kolom wajib diisi." });
  }
  if (!EMAIL_RE.test(email)) {
    return res
      .status(400)
      .json({ ok: false, error: "Format email tidak valid." });
  }
  if (!ALLOWED_SERVICES.includes(service)) {
    return res.status(400).json({ ok: false, error: "Layanan tidak valid." });
  }

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:3px solid #0a0a0a;border-radius:16px;overflow:hidden">
      <div style="background:#b8ff2c;padding:16px 20px;border-bottom:3px solid #0a0a0a">
        <h2 style="margin:0;color:#0a0a0a">Inquiry Baru dari Portfolio</h2>
      </div>
      <div style="padding:20px;color:#0a0a0a;line-height:1.6">
        <p><strong>Nama:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        <p><strong>Bisnis / Perusahaan:</strong> ${escapeHtml(business)}</p>
        <p><strong>Layanan:</strong> ${escapeHtml(service)}</p>
        <p><strong>Deskripsi Masalah:</strong></p>
        <div style="background:#fffdf5;border:2px solid #0a0a0a;border-radius:10px;padding:12px;white-space:pre-wrap">${escapeHtml(problem)}</div>
        <p style="font-size:12px;color:#555;margin-top:20px">Balas email ini untuk langsung membalas ${escapeHtml(name)}.</p>
      </div>
    </div>`;

  const text = [
    "Inquiry baru dari portfolio",
    "",
    `Nama: ${name}`,
    `Email: ${email}`,
    `Bisnis: ${business}`,
    `Layanan: ${service}`,
    "",
    "Deskripsi Masalah:",
    problem,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: email,
        subject: `[Inquiry] ${service} - ${name} (${business})`,
        html,
        text,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Resend error:", response.status, detail);
      return res.status(500).json({
        ok: false,
        error:
          "Gagal mengirim pesan. Coba lagi nanti atau hubungi lewat email langsung.",
      });
    }

    return res.json({ ok: true });
  } catch (err) {
    console.error("Failed to send inquiry email:", err.message);
    return res.status(500).json({
      ok: false,
      error:
        "Gagal mengirim pesan. Coba lagi nanti atau hubungi lewat email langsung.",
    });
  }
});

// Generic error handler (e.g. CORS rejection, bad JSON)
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(400).json({ ok: false, error: "Permintaan tidak valid." });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
