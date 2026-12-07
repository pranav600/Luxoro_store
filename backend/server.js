import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import { verifyToken } from "./middleware/auth.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, ".env") });

const app = express();

// CORS — whitelist known origins only
const allowedOrigins = [
  "http://localhost:3000",
  "https://luxoro-store.vercel.app",
  "https://luxoro-store-frontend.onrender.com",
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. curl, mobile apps)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS policy: origin ${origin} not allowed`));
      }
    },
    credentials: true,
  })
);

app.use(bodyParser.json({ limit: "10mb" }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/assets", express.static(path.join(__dirname, "public/assets")));

// Database connection
const PORT = process.env.PORT || 7000;

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/cart", verifyToken, cartRoutes);
app.use("/api/orders", verifyToken, orderRoutes);

// Health check API endpoint
app.get("/api/health", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.json({
    status: "Online",
    version: "1.0.0",
    database: dbConnected ? "Connected" : "Disconnected",
    environment: process.env.NODE_ENV || "Production",
    timestamp: new Date().toISOString(),
  });
});

// Backend Dashboard UI
app.get("/", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  const environment = process.env.NODE_ENV || "Production";

  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Luxoro API</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      color: #e6f4ee;
      background:
        radial-gradient(circle at 15% 20%, rgba(16, 185, 129, 0.14), transparent 45%),
        radial-gradient(circle at 85% 85%, rgba(217, 119, 6, 0.08), transparent 45%),
        #07110d;
    }
    .card {
      width: 100%;
      max-width: 820px;
      background: rgba(11, 22, 18, 0.92);
      border: 1px solid rgba(52, 211, 153, 0.14);
      border-radius: 18px;
      padding: 32px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 24px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      margin-bottom: 24px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .brand-icon {
      width: 28px;
      height: 28px;
      color: #10b981;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .brand-title {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 26px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #f3faf7;
    }
    .brand-sub {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.08em;
      color: #10b981;
      margin-left: 6px;
    }
    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(16, 185, 129, 0.28);
      color: #34d399;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
    }
    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #10b981;
      box-shadow: 0 0 8px #10b981;
    }
    .grid {
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 20px;
      margin-bottom: 24px;
    }
    @media (max-width: 700px) {
      .grid { grid-template-columns: 1fr; }
    }
    .panel {
      background: rgba(255, 255, 255, 0.025);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 14px;
      padding: 20px;
    }
    .panel-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.1em;
      color: #9ca3af;
      margin-bottom: 16px;
      text-transform: uppercase;
    }
    .endpoints {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .endpoint {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 14px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.025);
      border: 1px solid rgba(255, 255, 255, 0.05);
      text-decoration: none;
      color: inherit;
      transition: border-color 0.2s, background 0.2s;
    }
    .endpoint:hover {
      border-color: rgba(16, 185, 129, 0.35);
      background: rgba(16, 185, 129, 0.05);
    }
    .endpoint-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .method {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.06em;
      padding: 4px 8px;
      border-radius: 6px;
      min-width: 44px;
      text-align: center;
    }
    .method-get {
      background: rgba(14, 116, 144, 0.28);
      color: #67e8f9;
      border: 1px solid rgba(34, 211, 238, 0.2);
    }
    .method-post {
      background: rgba(16, 185, 129, 0.2);
      color: #34d399;
      border: 1px solid rgba(16, 185, 129, 0.25);
    }
    .path {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 13px;
      color: #e5e7eb;
    }
    .desc {
      font-size: 12px;
      color: #9ca3af;
    }
    .health-rows {
      display: flex;
      flex-direction: column;
      gap: 18px;
      margin-top: 8px;
    }
    .health-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
    }
    .health-label { color: #9ca3af; }
    .health-val { font-weight: 600; color: #f3faf7; }
    .health-ok { color: #10b981; }
    .health-warn { color: #f59e0b; }
    .btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 15px 20px;
      border: none;
      border-radius: 12px;
      background: #10b981;
      color: #04130d;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.2s, transform 0.1s;
    }
    .btn:hover { background: #34d399; }
    .btn:active { transform: scale(0.99); }
    .btn:disabled { opacity: 0.7; cursor: wait; }
    .footer {
      text-align: center;
      margin-top: 20px;
      font-size: 12px;
      color: #6b7280;
    }
  </style>
</head>
<body>
  <main class="card">
    <header class="header">
      <div class="brand">
        <div class="brand-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="7" width="18" height="12" rx="3"></rect>
            <path d="M8 7V5a4 4 0 0 1 8 0v2"></path>
          </svg>
        </div>
        <div>
          <span class="brand-title">Luxoro</span>
          <span class="brand-sub">API</span>
        </div>
      </div>
      <div class="status-pill">
        <span class="status-dot"></span>
        OPERATIONAL
      </div>
    </header>

    <section class="grid">
      <div class="panel">
        <div class="panel-title">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
          API Route Endpoints
        </div>
        <div class="endpoints">
          <a class="endpoint" href="/">
            <div class="endpoint-left">
              <span class="method method-get">GET</span>
              <span class="path">/</span>
            </div>
            <span class="desc">API Dashboard</span>
          </a>
          <a class="endpoint" href="/api/products">
            <div class="endpoint-left">
              <span class="method method-get">GET</span>
              <span class="path">/api/products</span>
            </div>
            <span class="desc">Product Catalog</span>
          </a>
          <div class="endpoint">
            <div class="endpoint-left">
              <span class="method method-post">POST</span>
              <span class="path">/api/auth</span>
            </div>
            <span class="desc">Authentication</span>
          </div>
          <div class="endpoint">
            <div class="endpoint-left">
              <span class="method method-post">POST</span>
              <span class="path">/api/orders</span>
            </div>
            <span class="desc">Order Processing</span>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
          Live Health
        </div>
        <div class="health-rows">
          <div class="health-row">
            <span class="health-label">Status</span>
            <span class="health-val health-ok" id="health-status">Online</span>
          </div>
          <div class="health-row">
            <span class="health-label">API Version</span>
            <span class="health-val" id="health-version">1.0.0</span>
          </div>
          <div class="health-row">
            <span class="health-label">Database</span>
            <span class="health-val ${dbConnected ? "health-ok" : "health-warn"}" id="health-db">${dbConnected ? "Connected" : "Disconnected"}</span>
          </div>
          <div class="health-row">
            <span class="health-label">Environment</span>
            <span class="health-val" id="health-env">${environment}</span>
          </div>
        </div>
      </div>
    </section>

    <button class="btn" id="test-btn" onclick="testConnectivity()">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="22" y1="2" x2="11" y2="13"></line>
        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
      </svg>
      <span id="btn-text">Test Connectivity</span>
    </button>

    <footer class="footer">
      Luxoro Back-end Platform &bull; &copy; 2026
    </footer>
  </main>

  <script>
    async function testConnectivity() {
      const btn = document.getElementById("test-btn");
      const btnText = document.getElementById("btn-text");
      btn.disabled = true;
      btnText.textContent = "Testing...";
      const start = performance.now();
      try {
        const res = await fetch("/api/health");
        const data = await res.json();
        const ms = Math.round(performance.now() - start);
        document.getElementById("health-status").textContent = data.status;
        document.getElementById("health-version").textContent = data.version;
        const dbEl = document.getElementById("health-db");
        dbEl.textContent = data.database;
        dbEl.className = "health-val " + (data.database === "Connected" ? "health-ok" : "health-warn");
        document.getElementById("health-env").textContent = data.environment;
        btnText.textContent = "Connected (" + ms + "ms)";
      } catch (err) {
        btnText.textContent = "Connection Failed";
      } finally {
        btn.disabled = false;
        setTimeout(() => { btnText.textContent = "Test Connectivity"; }, 3000);
      }
    }
  </script>
</body>
</html>`);
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
