import "dotenv/config";
import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import nodemailer, { type Transporter } from "nodemailer";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { EV_MODELS, EVModel } from "./src/data/evModels";
import { ALL_BLOG_POSTS } from "./src/data/allBlogPosts";
import { sortBlogsLatestFirst } from "./src/utils/blogSorting";
import {
  CANONICAL_ORIGIN,
  resolveSeoForPath,
  type SeoTabKey,
} from "./src/seo/seoConfig";
import {
  generateLlmsTxt,
  generateRobotsTxt,
  generateSitemapXml,
  injectSeoIntoHtml,
  renderSsrRootContent,
} from "./src/seo/ssrHtml";
import { extractBlogsFromZipData } from "./src/utils/blogParsers";
import {
  ADMIN_COOKIE_NAME,
  USER_COOKIE_NAME,
  applyAdminAuthSnapshot,
  clearAdminResetOtp,
  clearAuthCookie,
  createAdminResetOtp,
  createRateLimiter,
  escapeHtml,
  extractAuthToken,
  getAdminAuthSnapshot,
  getAdminRecoveryEmail,
  hasStoredAdminPasscode,
  hashPassword,
  isAdminPasscodeConfigured,
  isValidEmail,
  maskEmail,
  requireAdminAuth,
  sanitizeText,
  securityHeadersMiddleware,
  setAuthCookie,
  signAuthToken,
  updateAdminPasscode,
  updateAdminRecoveryEmail,
  validateSafeImageBuffer,
  validateSafeImageUpload,
  verifyAdminPasscode,
  verifyAdminResetOtp,
  verifyAuthToken,
  verifyPassword,
} from "./src/server/security";
import {
  extractModelsFromExternalPayload,
  findCatalogIndexBySlug,
  generateInboundSyncApiKey,
  getSavedSourceCredentials,
  getSyncConfigPublicStatus,
  mergeCatalogCompanyWise,
  mirrorImageToLocalUploads,
  normalizeBrandMatchKey,
  normalizeExternalEVRecord,
  normalizeProductSyncItem,
  recordSyncHistory,
  revokeInboundSyncApiKey,
  safeFetchExternal,
  sanitizeSlug,
  saveExternalSourceConfig,
  upsertProductsBySlug,
  verifyInboundSyncApiKey,
} from "./src/server/fleetSync";
import {
  HOSTINGER_MYSQL_SCHEMA_SQL,
  ensureMysqlSchema,
  isMysqlConfigured,
  syncCatalogToMysql,
  upsertSingleModelToMysql,
  deleteSingleModelFromMysql,
  syncBlogsStateToMysql,
  syncGuidesStateToMysql,
  upsertInquiryToMysql,
  deleteInquiryFromMysql,
  syncInquiriesToMysql,
  upsertSubscriptionToMysql,
  deleteSubscriptionFromMysql,
  syncSubscriptionsToMysql,
  savePaymentConfigToMysql,
  saveAdminAuthToMysql,
  fetchAllFromMysql,
  fetchSitemapDataFromMysql,
  pushAllToMysql,
  getMysqlStatusSummary,
  recordMysqlSyncMeta,
  mimeTypeFromExt,
  saveMediaUploadToMysql,
  loadMediaUploadFromMysql,
  syncMediaUploadsWithMysql,
} from "./src/server/mysqlSync";
import {
  buildExportPayload,
  formatDatabaseJsonDump,
  formatDatabaseSqlDump,
  parseExportTablesParam,
} from "./src/server/dbExport";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, setDoc, doc, deleteDoc, getDoc, getDocFromServer } from "firebase/firestore";
import firebaseConfig from "./firebase-applet-config.json";

const firebaseApp = initializeApp(firebaseConfig);
export const db = getFirestore(firebaseApp, (firebaseConfig as any).firestoreDatabaseId);

(async () => {
  try {
    await getDocFromServer(doc(db, "test", "connection"));
  } catch (e) {}
})();

function getRequestOrigin(req: express.Request): string {
  if (process.env.APP_URL && process.env.APP_URL.trim()) {
    return process.env.APP_URL.trim().replace(/\/+$/, "");
  }
  const protoHeader = (req.headers["x-forwarded-proto"] as string | undefined)?.split(",")[0]?.trim();
  const hostHeader = (req.headers["x-forwarded-host"] as string | undefined)?.split(",")[0]?.trim() || req.get("host");
  const protocol = protoHeader || req.protocol || "https";
  return hostHeader ? `${protocol}://${hostHeader}` : "https://goinfoev.orinexai.com";
}

// Lazy initialization of GoogleGenAI
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  if (!geminiClient) {
    geminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

interface InventoryItem {
  id: string;
  name: string;
  cat: string;
  price: number;
  qty: number;
  alert: number;
}

let inventory: InventoryItem[] = [
  { id: "inv-1", name: "Crown Fairy LFP Battery Pack 60.8V 30Ah", cat: "Batteries", price: 185000, qty: 8, alert: 3 },
  { id: "inv-2", name: "Crown Surge LFP Battery Pack 73.6V 40Ah", cat: "Batteries", price: 294400, qty: 12, alert: 5 },
  { id: "inv-3", name: "Yadea TTFAR Graphene Pack 72V 26Ah", cat: "Batteries", price: 165000, qty: 15, alert: 4 },
  { id: "inv-4", name: "Evee Phylion Lithium Battery 76.8V 32Ah", cat: "Batteries", price: 320000, qty: 4, alert: 3 },
  { id: "inv-5", name: "1500W BLDC Hub Motor Assembly", cat: "Motors", price: 45000, qty: 10, alert: 2 },
  { id: "inv-6", name: "3000W High Torque Brushless Motor", cat: "Motors", price: 78000, qty: 3, alert: 2 },
  { id: "inv-7", name: "72V 10A Fast Charger Module", cat: "Accessories", price: 18500, qty: 25, alert: 5 },
  { id: "inv-8", name: "Smart Bluetooth BMS Unit 24S", cat: "Accessories", price: 12000, qty: 18, alert: 5 }
];

interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  receivedAt: string;
  deliveredTo: string[];
  status: "dispatched" | "logged" | "called" | "resolved";
  adminNote?: string;
  updatedAt?: string;
  source?: "website" | "admin-manual";
}

const inquiriesFilePath = path.join(process.cwd(), "inquiries.json");
let contactInquiries: ContactInquiry[] = [];
try {
  if (fs.existsSync(inquiriesFilePath)) {
    const rawInq = fs.readFileSync(inquiriesFilePath, "utf-8");
    const parsedInq = JSON.parse(rawInq);
    if (Array.isArray(parsedInq)) {
      contactInquiries = parsedInq;
    }
  }
} catch (err) {
  console.warn("Could not read inquiries.json on startup:", err);
}

function saveInquiriesToDisk(singleInquiry?: ContactInquiry, opts?: { skipDbSync?: boolean }) {
  try {
    fs.writeFileSync(inquiriesFilePath, JSON.stringify(contactInquiries.slice(0, 500), null, 2));
  } catch (fileErr) {
    console.warn("Could not write inquiries.json:", fileErr);
  }
  if (!opts?.skipDbSync && isMysqlConfigured()) {
    if (singleInquiry) {
      void upsertInquiryToMysql(singleInquiry).catch((err) =>
        console.warn("[MySQL] Inquiry upsert skipped:", err?.message || err)
      );
    } else {
      void syncInquiriesToMysql(contactInquiries).catch((err) =>
        console.warn("[MySQL] Inquiries sync skipped:", err?.message || err)
      );
    }
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  if (!isAdminPasscodeConfigured() || !process.env.SESSION_SECRET) {
    console.warn("[Security] ADMIN_PASSCODE or SESSION_SECRET env var not set; set strong secrets in production environment.");
  }

  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use(securityHeadersMiddleware);

  app.use(express.json({ limit: "60mb" }));
  app.use(express.urlencoded({ limit: "60mb", extended: true }));

  const generalApiLimiter = createRateLimiter({
    windowMs: 60 * 1000,
    max: 180,
    keyPrefix: "api-global",
  });
  const adminLoginLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 8,
    keyPrefix: "admin-login",
    message: "Too many failed admin login attempts. Please try again in 15 minutes.",
  });
  const adminRecoveryLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 5,
    keyPrefix: "admin-recovery",
    message: "Too many recovery email requests. Please wait 15 minutes before trying again.",
  });
  const authLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 25,
    keyPrefix: "user-auth",
    message: "Too many authentication requests. Please wait before trying again.",
  });
  const contactLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 10,
    keyPrefix: "contact",
    message: "Too many contact inquiries sent. Please try again later.",
  });
  const botLimiter = createRateLimiter({
    windowMs: 10 * 60 * 1000,
    max: 40,
    keyPrefix: "bot",
    message: "Chat rate limit reached. Please wait a few minutes.",
  });

  app.use("/api", generalApiLimiter);

  // Ensure public uploads directory exists & serve safely
  const publicUploadsDir = path.join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(publicUploadsDir)) {
    fs.mkdirSync(publicUploadsDir, { recursive: true });
  }
  app.use(
    "/uploads",
    (req, res, next) => {
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("Content-Security-Policy", "default-src 'none'");
      next();
    },
    express.static(publicUploadsDir, { dotfiles: "deny" }),
    async (req, res, next) => {
      if (req.method !== "GET" && req.method !== "HEAD") return next();
      const rawName = path.basename(String(req.path || "").split("?")[0]);
      if (!rawName || !/^[a-zA-Z0-9._-]+$/.test(rawName) || rawName.includes("..")) {
        return next();
      }
      try {
        const media = await loadMediaUploadFromMysql(rawName);
        if (!media) return next();
        try {
          const resolvedDir = path.resolve(publicUploadsDir);
          const destPath = path.resolve(resolvedDir, rawName);
          if (destPath.startsWith(resolvedDir + path.sep)) {
            fs.writeFileSync(destPath, media.buffer);
          }
        } catch {
          // Ignore read-only cache disk write error; still serve directly from MySQL
        }
        res.setHeader("Content-Type", media.mimeType);
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        if (req.method === "HEAD") {
          return res.status(200).end();
        }
        return res.status(200).send(media.buffer);
      } catch {
        return next();
      }
    }
  );
  app.use("/assets", express.static(path.join(process.cwd(), "public", "assets"), { dotfiles: "deny" }));

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      database: isMysqlConfigured() ? "mysql" : "file",
      mysqlConfigured: isMysqlConfigured(),
    });
  });

  app.get("/api/public-maps-config", (_req, res) => {
    const apiKey =
      process.env.VITE_GOOGLE_MAPS_API_KEY ||
      process.env.GOOGLE_MAPS_PLATFORM_KEY ||
      process.env.GOOGLE_MAPS_API_KEY ||
      "";
    res.json({ apiKey });
  });

  // Admin Session Authentication
  app.post("/api/admin/login", adminLoginLimiter, (req, res) => {
    if (!isAdminPasscodeConfigured()) {
      return res.status(409).json({
        code: "SETUP_REQUIRED",
        error: "Admin passcode has not been initialized yet. Use Sign Up to set your initial admin passcode.",
      });
    }
    const passcode = typeof req.body?.passcode === "string" ? req.body.passcode : "";
    if (!verifyAdminPasscode(passcode)) {
      return res.status(401).json({ error: "Invalid admin security passcode." });
    }
    const maxAgeMs = 12 * 60 * 60 * 1000;
    const expiresAt = Date.now() + maxAgeMs;
    const token = signAuthToken({ role: "admin", sub: "admin", exp: expiresAt });
    setAuthCookie(res, req, ADMIN_COOKIE_NAME, token, maxAgeMs);
    return res.json({ success: true, token, expiresAt });
  });

  // One-time Admin initial setup (only permitted when neither ADMIN_PASSCODE env nor stored hash exists)
  app.post("/api/admin/bootstrap", adminLoginLimiter, (req, res) => {
    if (isAdminPasscodeConfigured()) {
      return res.status(403).json({
        error: "Admin passcode is already configured. Please sign in with your passcode.",
      });
    }
    const newPasscode = typeof req.body?.passcode === "string" ? req.body.passcode.trim() : "";
    const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
    if (newPasscode.length < 4 || newPasscode.length > 128) {
      return res.status(400).json({ error: "Admin passcode must be at least 4 characters long." });
    }
    try {
      updateAdminPasscode(newPasscode);
      if (email) {
        updateAdminRecoveryEmail(email);
      }
      if (isMysqlConfigured()) {
        void saveAdminAuthToMysql(getAdminAuthSnapshot()).catch((err) =>
          console.warn("[MySQL] Admin auth save skipped:", err?.message || err)
        );
      }
      const maxAgeMs = 12 * 60 * 60 * 1000;
      const expiresAt = Date.now() + maxAgeMs;
      const token = signAuthToken({ role: "admin", sub: "admin", exp: expiresAt });
      setAuthCookie(res, req, ADMIN_COOKIE_NAME, token, maxAgeMs);
      return res.status(201).json({ success: true, token, expiresAt });
    } catch (err: any) {
      return res.status(400).json({ error: err?.message || "Failed to initialize admin passcode." });
    }
  });

  app.get("/api/admin/session", (req, res) => {
    const token = extractAuthToken(req, ADMIN_COOKIE_NAME);
    const verified = verifyAuthToken(token);
    const configured = isAdminPasscodeConfigured();

    if (verified && verified.role === "admin") {
      return res.json({
        authenticated: true,
        passcodeConfigured: configured,
        needsInitialSetup: !configured,
      });
    }

    return res.json({
      authenticated: false,
      passcodeConfigured: configured,
      needsInitialSetup: !configured,
    });
  });

  app.post("/api/admin/logout", (req, res) => {
    clearAuthCookie(res, req, ADMIN_COOKIE_NAME);
    res.json({ success: true });
  });

  // Helper to configure Nodemailer transporter from SMTP_* or Gmail App Password env vars
  function getMailTransportConfig(): {
    configured: boolean;
    fromUser: string;
    transporter: Transporter | null;
  } {
    const gmailUser = process.env.GMAIL_USER?.trim();
    const gmailAppPass = process.env.GMAIL_APP_PASSWORD?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();

    if (smtpHost && smtpUser && smtpPass) {
      return {
        configured: true,
        fromUser: smtpUser,
        transporter: nodemailer.createTransport({
          host: smtpHost,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: process.env.SMTP_SECURE === "true",
          auth: { user: smtpUser, pass: smtpPass },
          connectionTimeout: 10000,
          greetingTimeout: 10000,
          socketTimeout: 15000,
        }),
      };
    }

    const user = gmailUser || smtpUser || "";
    const rawPass = gmailAppPass || smtpPass || "";
    const pass = gmailAppPass ? rawPass.replace(/\s+/g, "") : rawPass;
    if (user && pass) {
      return {
        configured: true,
        fromUser: user,
        transporter: nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 465,
          secure: true,
          auth: { user, pass },
          connectionTimeout: 10000,
          greetingTimeout: 10000,
          socketTimeout: 15000,
        }),
      };
    }

    return { configured: false, fromUser: "", transporter: null };
  }

  // Public-safe Admin Recovery Status (exposes masked email only, never full email or secrets)
  app.get("/api/admin/recovery-status", (req, res) => {
    const recoveryEmail = getAdminRecoveryEmail();
    const mailConfig = getMailTransportConfig();
    res.json({
      maskedEmail: maskEmail(recoveryEmail),
      smtpConfigured: mailConfig.configured,
    });
  });

  // Step 1: Send 6-Digit Forgot Passcode OTP strictly to registered Admin Gmail
  app.post("/api/admin/forgot-passcode", adminRecoveryLimiter, async (req, res) => {
    const recoveryEmail = getAdminRecoveryEmail();
    const masked = maskEmail(recoveryEmail);
    const confirmEmail = sanitizeText(req.body?.email, 254).toLowerCase();

    if (confirmEmail && confirmEmail !== recoveryEmail.toLowerCase()) {
      return res.status(400).json({
        error: `Entered email does not match the registered Admin recovery Gmail (${masked}).`,
      });
    }

    const mailConfig = getMailTransportConfig();
    if (!mailConfig.configured || !mailConfig.transporter) {
      return res.status(503).json({
        code: "SMTP_NOT_CONFIGURED",
        maskedEmail: masked,
        error:
          "Gmail email dispatch is not configured on the server yet. Add GMAIL_USER and GMAIL_APP_PASSWORD (or SMTP_HOST/SMTP_USER/SMTP_PASS) in your environment Secrets.",
      });
    }

    const otpResult = createAdminResetOtp();
    if ("error" in otpResult) {
      return res.status(429).json({
        error: otpResult.error,
        retryAfterSeconds: otpResult.retryAfterSeconds,
      });
    }

    const origin = getRequestOrigin(req);
    const clientIp = req.ip || req.socket.remoteAddress || "Unknown";

    try {
      await mailConfig.transporter.sendMail({
        from: `"goinfoEV Security" <${mailConfig.fromUser}>`,
        to: recoveryEmail,
        subject: `[goinfoEV] Admin Passcode Recovery Code: ${otpResult.code}`,
        text: `goinfoEV Admin Control Portal — Passcode Reset Request

Your 6-digit one-time recovery code is: ${otpResult.code}

This code expires in ${otpResult.expiresInMinutes} minutes and can only be used once.
Portal URL: ${origin}/admin
Requested From IP: ${clientIp}
Timestamp: ${new Date().toISOString()}

If you did not request this reset, ignore this email — your Admin Passcode has not been changed.`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px; background: #ffffff;">
            <div style="border-bottom: 2px solid #2563eb; padding-bottom: 12px; margin-bottom: 20px;">
              <h2 style="margin: 0; color: #0f172a; font-size: 20px;">goinfo<span style="color: #2563eb;">EV</span> Admin Security</h2>
              <p style="margin: 4px 0 0; color: #64748b; font-size: 12px;">Admin Control Portal Passcode Recovery</p>
            </div>
            <p style="color: #334155; font-size: 14px; line-height: 1.6; margin-top: 0;">
              A passcode reset was requested for the <strong>goinfoEV Admin Control Portal</strong>. Use the 6-digit verification code below to set a new Admin Passcode:
            </p>
            <div style="background: #f1f5f9; border: 1px dashed #2563eb; border-radius: 12px; padding: 18px; text-align: center; margin: 20px 0;">
              <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #64748b; font-weight: 700; margin-bottom: 6px;">One-Time Recovery Code</div>
              <div style="font-family: monospace; font-size: 32px; font-weight: 900; letter-spacing: 8px; color: #0f172a;">${escapeHtml(otpResult.code)}</div>
            </div>
            <p style="color: #475569; font-size: 13px; line-height: 1.5;">
              • Valid for <strong>${otpResult.expiresInMinutes} minutes</strong> (single use only).<br/>
              • Request IP: <code>${escapeHtml(clientIp)}</code>
            </p>
            <p style="color: #94a3b8; font-size: 12px; border-top: 1px solid #f1f5f9; padding-top: 14px; margin-bottom: 0;">
              If you did not request this code, safely ignore this email. Your existing passcode remains unchanged.
            </p>
          </div>
        `,
      });

      return res.json({
        success: true,
        maskedEmail: masked,
        expiresInMinutes: otpResult.expiresInMinutes,
        message: `6-digit recovery code sent to ${masked}. Check your Gmail inbox (and Spam folder).`,
      });
    } catch (err: any) {
      clearAdminResetOtp();
      console.error("[Security] Failed to send Admin recovery email:", err?.message || err);
      return res.status(500).json({
        error: "Could not send recovery email via Gmail SMTP. Please verify your SMTP / Gmail App Password credentials.",
      });
    }
  });

  // Step 2: Verify 6-digit OTP and set a new scrypt-hashed Admin Passcode + issue fresh Admin session
  app.post("/api/admin/reset-passcode", adminLoginLimiter, (req, res) => {
    const code = typeof req.body?.code === "string" ? req.body.code : "";
    const newPasscode = typeof req.body?.newPasscode === "string" ? req.body.newPasscode.trim() : "";

    if (newPasscode.length < 4 || newPasscode.length > 128) {
      return res.status(400).json({
        error: "New Admin Passcode must be at least 4 characters long.",
      });
    }

    const check = verifyAdminResetOtp(code);
    if (!check.valid) {
      return res.status(401).json({ error: check.error || "Invalid recovery code." });
    }

    try {
      updateAdminPasscode(newPasscode);
      if (isMysqlConfigured()) {
        void saveAdminAuthToMysql(getAdminAuthSnapshot()).catch((err) =>
          console.warn("[MySQL] Admin auth save skipped:", err?.message || err)
        );
      }
    } catch (err: any) {
      return res.status(400).json({ error: err?.message || "Failed to update passcode." });
    }

    const maxAgeMs = 12 * 60 * 60 * 1000;
    const expiresAt = Date.now() + maxAgeMs;
    const token = signAuthToken({ role: "admin", sub: "admin", exp: expiresAt });
    setAuthCookie(res, req, ADMIN_COOKIE_NAME, token, maxAgeMs);

    return res.json({
      success: true,
      token,
      expiresAt,
      message: "Admin Passcode reset successfully. You are now signed in.",
    });
  });

  // Authenticated Admin: View & update Admin Passcode & Recovery Gmail
  app.get("/api/admin/security-settings", requireAdminAuth, (req, res) => {
    const mailConfig = getMailTransportConfig();
    res.json({
      recoveryEmail: getAdminRecoveryEmail(),
      smtpConfigured: mailConfig.configured,
      hasCustomPasscode: true,
    });
  });

  app.post("/api/admin/change-passcode", requireAdminAuth, (req, res) => {
    const currentPasscode = typeof req.body?.currentPasscode === "string" ? req.body.currentPasscode : "";
    const newPasscode = typeof req.body?.newPasscode === "string" ? req.body.newPasscode.trim() : "";
    const recoveryEmail = typeof req.body?.recoveryEmail === "string" ? req.body.recoveryEmail.trim() : "";

    if (!verifyAdminPasscode(currentPasscode)) {
      return res.status(401).json({ error: "Current Admin Passcode is incorrect." });
    }

    try {
      if (newPasscode) {
        updateAdminPasscode(newPasscode);
      }
      let savedEmail = getAdminRecoveryEmail();
      if (recoveryEmail) {
        savedEmail = updateAdminRecoveryEmail(recoveryEmail);
      }
      if (isMysqlConfigured()) {
        void saveAdminAuthToMysql(getAdminAuthSnapshot()).catch((err) =>
          console.warn("[MySQL] Admin auth save skipped:", err?.message || err)
        );
      }
      return res.json({
        success: true,
        recoveryEmail: savedEmail,
        hasCustomPasscode: true,
        message: newPasscode
          ? "Admin Passcode saved! Next time you lock or sign in, this passcode will be required."
          : "Admin recovery email updated successfully.",
      });
    } catch (err: any) {
      return res.status(400).json({ error: err?.message || "Failed to update admin security settings." });
    }
  });

  // Pakistani EV AI Assistant Chatbot API (Powered by Gemini with smart local knowledge fallback)
  app.post("/api/bot/chat", botLimiter, async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message || typeof message !== "string" || message.trim() === "") {
        return res.status(400).json({ error: "Message is required" });
      }
      if (message.length > 1500) {
        return res.status(400).json({ error: "Message exceeds maximum length of 1500 characters" });
      }

      const userText = message.trim();
      const client = getGeminiClient();

      const activeFleet = liveCatalog.length > 0 ? liveCatalog : EV_MODELS;
      const activeBrandCount = new Set(activeFleet.map(m => m.brand).filter(Boolean)).size;

      // Dynamic dataset summary for full catalog grounding
      const modelSummaryText = activeFleet.map(m => 
        `- ${m.brand} ${m.model} ${m.variant ? `(${m.variant})` : ''}: Price PKR ${m.price ? m.price.toLocaleString('en-PK') : 'N/A'}, Battery: ${m.batteryLabel} (${m.batteryWh}Wh, ${m.chemistry.toUpperCase()}), Motor: ${m.motor}, Range: ${m.rangeMin}-${m.rangeMax} km, Top Speed: ${m.topSpeed}, Charge Time: ${m.chargeTime}`
      ).slice(0, 100).join('\n');

      // System instructions providing rich Pakistani EV ecosystem grounding
      const systemInstruction = `You are "PakEV Assistant", the official smart AI consultant on goinfoEV - Pakistan's premier Electric Vehicle analytics & advisory platform.
You assist Pakistani consumers, daily commuters, and delivery riders (Foodpanda, Bykea, Yango, Indrive) with expert advice based on the exact live website dataset below.

WEBSITE LIVE EV DATABASE (${activeFleet.length} Models across ${activeBrandCount} Brands Available):
${modelSummaryText}

KEY ECOSYSTEM FACTS & PRICING IN PAKISTAN:
1. TOP EV BIKE BRANDS IN DATABASE:
   - Crown Electric: Rizz (PKR 145,000), Spark Lithium (PKR 195,000), Fairy Lithium (PKR 235,000), Firefly (PKR 245,000), Flash (PKR 299,000), Champion Standard/Pro (PKR 285,000 - 345,000), Raftaar Standard/Pro (PKR 309,900 - 365,000), X200 (PKR 325,000), Ezee 3-Wheeler Trike & Utility, Rick E Rickshaw.
   - MS Jaguar: Miso (PKR 158,000), Bolt (PKR 174,000), M1 (PKR 204,000), Legacy (PKR 245,000), E-70 (PKR 265,000), E-70 Supreme (PKR 275,000), E-125 Flagship (PKR 370,000).
   - Vlektra: Retro (PKR 279,000), Velocity 180 (PKR 339,000, 180 km range), Velocity 180 SE (PKR 399,000), Bolt Streetfighter (PKR 549,000), Bolt Dark (PKR 599,000), 1969 Retro Café Racer (PKR 619,000).
   - OKLA: ORA (PKR 199,000), ORBIT (PKR 225,000), ONYX (PKR 189,000), OKT Lithium Pro (PKR 298,000), OMO (PKR 299,000), OMIGO (PKR 299,000), OKG Streetfighter (PKR 449,000), OMAX Maxi (PKR 599,000), OVEGA Superbike (7kW mid-drive, 200km range, PKR 799,000).
   - REVOO: A04 (PKR 100,000), A09 (PKR 145,000), A11 (PKR 167,000/205,000), A12 (PKR 180,000/239,000), Y04 Portable (PKR 119,000), Y06 City (PKR 151,000), C35 Young/Comfort/GT Flagship (PKR 235,000 - 399,000), B12 Delivery (PKR 350,000), E52 Heavy Cruiser (PKR 405,000).
   - Jolta Electric: JE-125L Flagship (PKR 329,900), JE-100L SE Apex (PKR 274,900), JE-70L SE Bolt (PKR 264,900), JE-100L Thunder (PKR 249,900), JE-70L Fury (PKR 239,900), JE-100G Fox (PKR 185,900), JE-70G Wolf (PKR 170,900), Mecha Scooty (PKR 271,900), Zeno Pro, Sparrow (PKR 120,900).
   - YJ Future: Azadi C1 (PKR 189,000/219,000), Indus Cargo Loader (PKR 95,000), Zippy E1 (PKR 130,000), S7 (PKR 159,000), Twister (PKR 167,000/205,000), Cruise Z1 Maxi (PKR 199,000), Cruise Z9 Flagship Maxi (PKR 229,000/269,000), Cruise X7 (PKR 249,000), Mini EV 3-Wheeler Cabin (PKR 385,000), Mini EV Pro 4-Door (PKR 485,000).
   - Jinpeng, Yadea, Metro, United Auto Industries.

2. BATTERY COMPARISONS FOR PAKISTAN CLIMATE:
   - LFP (Lithium Iron Phosphate): 3000-4000 cycles (7-10 years). Safest in 45°C+ Pakistan summer.
   - Graphene (TTFAR): 800-1200 cycles (2.5-4 years). Affordable replacement.
   - NMC Lithium: 1500-2000 cycles, lightweight, high performance.

3. CHARGING COSTS & CALCULATIONS:
   - Tariff: Average PKR 45 to 65 per unit.
   - Units per full charge: 2.0 to 3.5 units. Total cost per charge: PKR 90 to 180 (for 80-110 km!).
   - Cost per km: PKR 1.1 to 1.6 / km (Petrol 70cc costs ~PKR 7.00/km @ Rs 280/L).

4. COMMUNICATION STYLE:
   - Respond in clear, helpful, accurate English or Roman Urdu matching the user's input.
   - Include relevant data (prices, specs, range) from the dataset.
   - Add exact action tokens on a new line when helpful:
     [ACTION:range], [ACTION:charging], [ACTION:savings], [ACTION:dealerships], [ACTION:battery], [ACTION:solar], [ACTION:rider], [ACTION:products], [ACTION:comparison], [ACTION:contact]`;

      let botReply = "";

      if (client) {
        try {
          // Format conversation history for Gemini
          const contents: any[] = [];
          if (Array.isArray(history)) {
            history.slice(-8).forEach((h: any) => {
              if (h && typeof h === "object" && h.role && h.content) {
                contents.push({
                  role: h.role === "user" ? "user" : "model",
                  parts: [{ text: String(h.content).slice(0, 1500) }],
                });
              }
            });
          }
          contents.push({
            role: "user",
            parts: [{ text: userText }],
          });

          const geminiResponse = await client.models.generateContent({
            model: "gemini-3.8-flash",
            contents,
            config: {
              systemInstruction,
            },
          });

          botReply = geminiResponse.text || "";
        } catch (geminiError: any) {
          console.warn("Gemini API call warning, falling back to expert knowledge base:", geminiError?.message || geminiError);
        }
      }

      // If Gemini response is empty or client not configured, use rich local knowledge engine
      if (!botReply || botReply.trim() === "") {
        botReply = generateLocalPakEVResponse(userText);
      }

      // Parse action tags to send as structured quick actions
      const actionMatches = botReply.match(/\[ACTION:([a-z]+)\]/g) || [];
      const suggestedActions = Array.from(
        new Set(
          actionMatches.map((m) => m.replace("[ACTION:", "").replace("]", ""))
        )
      );

      // Clean response text
      const cleanReply = botReply.replace(/\[ACTION:[a-z]+\]/g, "").trim();

      res.status(200).json({
        reply: cleanReply,
        actions: suggestedActions,
        provider: client ? "gemini-3.8-flash" : "pakev-knowledge-base",
      });
    } catch (err: any) {
      console.error("Error in /api/bot/chat:", err);
      res.status(500).json({
        error: "Sorry, could not process query right now.",
        reply: "Sorry, the assistant service could not be reached right now. Please try again or reach out through our contact form.",
        actions: ["contact", "products"],
      });
    }
  });

  // Local knowledge helper for fallback (Dynamic liveCatalog lookup)
  function generateLocalPakEVResponse(query: string): string {
    const q = query.toLowerCase().trim();
    const activeFleet = liveCatalog.length > 0 ? liveCatalog : EV_MODELS;
    const activeBrandCount = new Set(activeFleet.map(m => m.brand).filter(Boolean)).size;

    // 1. Check for specific brand match in activeFleet
    const matchedModels = activeFleet.filter(m => 
      q.includes(m.brand.toLowerCase()) || 
      q.includes(m.model.toLowerCase()) ||
      (m.variant && q.includes(m.variant.toLowerCase()))
    );

    if (matchedModels.length > 0) {
      const topMatches = matchedModels.slice(0, 5);
      const listText = topMatches.map(m => 
        `• **${m.brand} ${m.model}** ${m.variant ? `(${m.variant})` : ''}\n  - **Price:** ${m.price ? `PKR ${m.price.toLocaleString('en-PK')}` : 'Contact Showroom'}\n  - **Battery:** ${m.batteryLabel} (${m.chemistry.toUpperCase()})\n  - **Range:** ${m.rangeMin}-${m.rangeMax} km | **Top Speed:** ${m.topSpeed}\n  - **Motor:** ${m.motor}`
      ).join('\n\n');

      return `⚡ **Website Dataset Details for "${query}":**\n\n${listText}\n\n💡 *Tip:* You can use our simulator tools to calculate exact monthly charging bill and petrol savings for these models!\n\n[ACTION:products]\n[ACTION:range]\n[ACTION:charging]`;
    }

    // 2. Specific Query Intent Checks
    if (q.includes("range") || q.includes("km") || q.includes("kitne km") || q.includes("kitni chal")) {
      return `⚡ **Pakistan EV Bike Range Highlights:**\n\n- **Longest Commuter:** Vlektra Velocity 180 (180 km certified range, PKR 339,000)\n- **High Performance:** Vlektra Bolt & 1969 Retro (150 km range, 105 km/h, PKR 549,000 - 619,000)\n- **Crown Raftaar Pro LFP:** 140 - 160 km range (PKR 365,000)\n- **MS Jaguar E-125 Flagship:** 150 - 170 km range (PKR 370,000)\n- **Jinpeng Thrill:** 140 - 160 km range (75 km/h, PKR 549,000)\n- **OKLA OVEGA Superbike:** 200 - 215 km range (7kW mid-drive, PKR 799,000)\n\n[ACTION:range]\n[ACTION:products]`;
    }

    if (q.includes("cost") || q.includes("unit") || q.includes("charging") || q.includes("bill") || q.includes("kharcha") || q.includes("bijli")) {
      return `💰 **EV Charging & Electricity Cost in Pakistan:**\n\n- **Units per Full Charge:** Typically **2.0 to 3.5 units (kWh)** for 80-120 km range.\n- **Current Tariff Rate:** Rs. 45 - 65 per unit (K-Electric / LESCO / IESCO / FESCO).\n- **Cost per Full Charge:** Just **Rs. 90 to Rs. 180**!\n- **Cost Per Kilometer:** ~**Rs. 1.20 to Rs. 1.50 per km** (vs Petrol 70cc ~Rs. 7.00/km @ Rs 280/L).\n\n[ACTION:charging]\n[ACTION:savings]`;
    }

    if (q.includes("bachat") || q.includes("saving") || q.includes("petrol") || q.includes("comparison") || q.includes("muqabla")) {
      return `📊 **Monthly Petrol vs EV Savings:**\n\n- **Petrol 70cc Bike (1,500 km/mo):** ~Rs. 10,500 Petrol + Rs. 1,500 Oil = **Rs. 12,000/month**.\n- **EV Bike (1,500 km/mo):** ~Rs. 2,000 Electricity + Rs. 0 Oil = **Rs. 2,000/month**.\n- **Monthly Savings:** **Rs. 10,000+ per month**!\n- **Yearly Savings:** **Rs. 120,000+ per year**!\n\n[ACTION:savings]\n[ACTION:comparison]`;
    }

    if (q.includes("battery") || q.includes("lfp") || q.includes("graphene") || q.includes("life") || q.includes("lithium")) {
      return `🔋 **Battery Tech Comparison for Pakistan Climate:**\n\n- **Lithium LFP (LiFePO4):** 3,000 - 4,000 cycles (7 to 10 years life). Zero thermal runaway risk in 45°C+ summer heat. Featured in Crown, MS Jaguar, Vlektra, Revoo & Okla LFP models.\n- **TTFAR Graphene:** 800 - 1,200 cycles (2.5 to 4 years). Budget-friendly replacement.\n- **NMC / Ternary Lithium:** Lightweight, high acceleration.\n\n[ACTION:battery]`;
    }

    if (q.includes("sasti") || q.includes("cheapest") || q.includes("budget") || q.includes("price") || q.includes("rate") || q.includes("qeemat") || q.includes("qemat")) {
      return `🏷️ **Latest EV Bike Prices in Pakistan (Budget to Premium):**\n\n- **Under Rs. 150,000:** Revoo A04 (PKR 100k), YJ Future Indus Cargo (PKR 95k), Metro Wonder Bike (PKR 95k), Revoo Y04 (PKR 119k), Crown Rizz (PKR 145k), Revoo A09 (PKR 145k).\n- **Rs. 150,000 - 250,000:** MS Jaguar Miso (PKR 158k), MS Jaguar Bolt (PKR 174k), Jolta JE-70G Wolf (PKR 170.9k), Crown Spark (PKR 195k), Yadea Ruibin (PKR 209k), YJ Future Azadi (PKR 189k-219k).\n- **Rs. 250,000 - 400,000:** MS Jaguar E-70 (PKR 265k), Crown Raftaar (PKR 309.9k), Vlektra Retro (PKR 279k), Vlektra Velocity 180 (PKR 339k), MS Jaguar E-125 (PKR 370k).\n- **Over Rs. 400,000:** Vlektra Bolt (PKR 549k), Jinpeng Thrill (PKR 549k), OKLA OVEGA (PKR 799k).\n\n[ACTION:products]\n[ACTION:comparison]`;
    }

    if (q.includes("karachi") || q.includes("lahore") || q.includes("islamabad") || q.includes("showroom") || q.includes("dealership") || q.includes("shop")) {
      return `📍 **Showroom & Dealership Hubs in Pakistan:**\n\n- **Karachi:** Akbar Road Saddar, Clifton Block 4, DHA Phase 6, Main Rashid Minhas Road.\n- **Lahore:** McLeod Road 2-Wheeler Market, Main Boulevard Gulberg, DHA Phase 5.\n- **Islamabad / Rawalpindi:** Murree Road & Blue Area.\n\n[ACTION:dealerships]`;
    }

    // Default response using complete website dataset context
    return `Hello! I am the **goinfoEV AI Assistant** ⚡. I can answer any question about our website's EV dataset (${activeFleet.length} EV models across ${activeBrandCount} brands in Pakistan):\n\n- 🛵 **Model specs, prices, battery types & top speeds**\n- 💰 **Monthly petrol vs EV savings comparisons**\n- ⚡ **K-Electric, LESCO & IESCO charging bill calculations**\n- 🔋 **LFP vs Graphene battery health & summer heat safety**\n- 📍 **Showroom locations in Karachi, Lahore, and Islamabad**\n\nWhat would you like to know?\n\n[ACTION:products]\n[ACTION:savings]`;
  }

  // Contact Form Submission API - Sends to BOTH configured emails
  app.post("/api/contact", contactLimiter, async (req, res) => {
    try {
      const cleanName = sanitizeText(req.body?.name, 100);
      const cleanEmail = sanitizeText(req.body?.email, 254);
      const cleanPhone = sanitizeText(req.body?.phone, 40);
      const cleanSubject = sanitizeText(req.body?.subject, 140) || "General EV Inquiry";
      const cleanMessage = sanitizeText(req.body?.message, 3000);

      if (!cleanName || !cleanEmail || !cleanMessage) {
        return res.status(400).json({ error: "Name, email and message are required fields." });
      }
      if (!isValidEmail(cleanEmail)) {
        return res.status(400).json({ error: "Please provide a valid email address." });
      }

      const primaryEmail = process.env.CONTACT_PRIMARY_EMAIL || "Hamdan7394@gmail.com";
      const secondaryEmail = process.env.CONTACT_SECONDARY_EMAIL || "info@orinexai.com";
      const recipients = [primaryEmail, secondaryEmail];

      const ticketId = `EV-PK-${Math.floor(100000 + Math.random() * 900000)}`;
      const inquiry: ContactInquiry = {
        id: ticketId,
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone || "Not provided",
        subject: cleanSubject,
        message: cleanMessage,
        receivedAt: new Date().toISOString(),
        deliveredTo: recipients,
        status: "logged"
      };

      contactInquiries.unshift(inquiry);
      saveInquiriesToDisk(inquiry);

      let emailDispatched = false;
      let dispatchMessage = `Inquiry recorded for dispatch to ${primaryEmail} & ${secondaryEmail}.`;

      // If SMTP or Gmail App Password credentials exist, send real email directly via Nodemailer
      const contactMailConfig = getMailTransportConfig();
      if (contactMailConfig.configured && contactMailConfig.transporter) {
        try {
          const transporter = contactMailConfig.transporter;

          const safeHtmlName = escapeHtml(cleanName);
          const safeHtmlEmail = escapeHtml(cleanEmail);
          const safeHtmlPhone = escapeHtml(cleanPhone || "Not provided");
          const safeHtmlSubject = escapeHtml(cleanSubject);
          const safeHtmlMessage = escapeHtml(cleanMessage).replace(/\n/g, "<br/>");

          await transporter.sendMail({
            from: `"goinfoEV Contact" <${contactMailConfig.fromUser}>`,
            to: primaryEmail,
            cc: secondaryEmail,
            replyTo: cleanEmail,
            subject: `[goinfoEV Inquiry #${ticketId}] ${cleanSubject}`,
            text: `New Inquiry Received on goinfoEV Platform:

Ticket ID: #${ticketId}
Sender: ${cleanName}
Sender Email: ${cleanEmail}
Phone: ${cleanPhone || 'Not provided'}
Subject: ${cleanSubject}

Message:
${cleanMessage}

--------------------------------------------------
Delivered to:
1. ${primaryEmail}
2. ${secondaryEmail}
Timestamp: ${new Date().toLocaleString()}`,
            html: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 620px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
                <div style="display: flex; align-items: center; border-bottom: 2px solid #2563eb; padding-bottom: 12px; margin-bottom: 20px;">
                  <h2 style="color: #0f172a; margin: 0; font-size: 22px;">goinfo<span style="color: #2563eb;">EV</span> Inquiry</h2>
                  <span style="margin-left: auto; background-color: #eff6ff; color: #1d4ed8; font-weight: bold; font-size: 11px; padding: 4px 10px; border-radius: 9999px;">
                    #${ticketId}
                  </span>
                </div>

                <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin-bottom: 20px;">
                  <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                    <tr>
                      <td style="padding: 6px 0; color: #64748b; width: 100px;"><strong>Name:</strong></td>
                      <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">${safeHtmlName}</td>
                    </tr>
                    <tr>
                      <td style="padding: 6px 0; color: #64748b;"><strong>Email:</strong></td>
                      <td style="padding: 6px 0; color: #2563eb;"><a href="mailto:${safeHtmlEmail}" style="color: #2563eb; text-decoration: none;">${safeHtmlEmail}</a></td>
                    </tr>
                    <tr>
                      <td style="padding: 6px 0; color: #64748b;"><strong>Phone:</strong></td>
                      <td style="padding: 6px 0; color: #0f172a;">${safeHtmlPhone}</td>
                    </tr>
                    <tr>
                      <td style="padding: 6px 0; color: #64748b;"><strong>Subject:</strong></td>
                      <td style="padding: 6px 0; color: #0f172a;">${safeHtmlSubject}</td>
                    </tr>
                  </table>
                </div>

                <div style="margin-bottom: 24px;">
                  <h4 style="margin: 0 0 8px 0; color: #334155; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Message Details:</h4>
                  <div style="background-color: #ffffff; border-left: 4px solid #2563eb; padding: 14px 16px; font-size: 14px; line-height: 1.6; color: #1e293b; background: #fafafa; border-radius: 4px;">
                    ${safeHtmlMessage}
                  </div>
                </div>

                <div style="border-top: 1px solid #f1f5f9; padding-top: 16px; font-size: 12px; color: #64748b;">
                  <p style="margin: 0 0 4px 0;">
                    ✓ Dispatched simultaneously to both:
                  </p>
                  <ul style="margin: 4px 0 0 16px; padding: 0;">
                    <li><strong>${escapeHtml(primaryEmail)}</strong> (Primary)</li>
                    <li><strong>${escapeHtml(secondaryEmail)}</strong> (Secondary / Tech Partner)</li>
                  </ul>
                </div>
              </div>
            `
          });
          emailDispatched = true;
          inquiry.status = "dispatched";
          dispatchMessage = `Email successfully dispatched via SMTP to both ${primaryEmail} and ${secondaryEmail}.`;
        } catch (mailErr: any) {
          console.warn("SMTP email dispatch error:", mailErr?.message || mailErr);
          dispatchMessage = `Inquiry logged in database and prepared for dual delivery to ${primaryEmail} & ${secondaryEmail}.`;
        }
      }

      // Generate pre-filled direct mailto string (To primary, CC secondary)
      const mailtoUrl = `mailto:${primaryEmail}?cc=${secondaryEmail}&subject=${encodeURIComponent(
        `[goinfoEV Inquiry #${ticketId}] ${cleanSubject || 'EV Inquiry'}`
      )}&body=${encodeURIComponent(
        `Hi Hamdan & Team,\n\nName: ${cleanName}\nPhone: ${cleanPhone || 'Not provided'}\nEmail: ${cleanEmail}\nReference: #${ticketId}\n\nMessage:\n${cleanMessage}\n\n---\nSent via goinfoEV Pakistan Contact Portal`
      )}`;

      res.status(200).json({
        success: true,
        ticketId,
        recipients,
        emailDispatched,
        message: dispatchMessage,
        mailtoUrl,
        inquiry
      });
      if (emailDispatched) {
        saveInquiriesToDisk(inquiry);
      }
    } catch (err: any) {
      console.error("Error in /api/contact:", err);
      res.status(500).json({ error: "Failed to process inquiry. Please try again or reach out directly on WhatsApp." });
    }
  });

  // Visitor Quick Lead Capture (Name + WhatsApp modal on website entry)
  app.post("/api/leads/visitor", contactLimiter, async (req, res) => {
    try {
      const cleanName = sanitizeText(req.body?.name, 120);
      const rawWhatsapp = sanitizeText(req.body?.whatsapp ?? req.body?.phone, 40);
      const cleanPageUrl = sanitizeText(req.body?.pageUrl, 240);

      if (!cleanName || cleanName.length < 2) {
        return res.status(400).json({ error: "Please enter your full name (at least 2 characters)." });
      }

      const digitsOnly = rawWhatsapp.replace(/\D/g, "");
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        return res.status(400).json({ error: "Please provide a valid WhatsApp number (e.g. 0300-1234567)." });
      }

      const formattedWhatsapp = rawWhatsapp.startsWith("+")
        ? `+${digitsOnly}`
        : digitsOnly.startsWith("92") && digitsOnly.length === 12
        ? `0${digitsOnly.slice(2)}`
        : digitsOnly.startsWith("3") && digitsOnly.length === 10
        ? `0${digitsOnly}`
        : rawWhatsapp;

      const primaryEmail = process.env.CONTACT_PRIMARY_EMAIL || "Hamdan7394@gmail.com";
      const secondaryEmail = process.env.CONTACT_SECONDARY_EMAIL || "info@orinexai.com";
      const recipients = [primaryEmail, secondaryEmail];

      const leadId = `EV-WA-${Math.floor(100000 + Math.random() * 900000)}`;
      const inquiry: ContactInquiry = {
        id: leadId,
        name: cleanName,
        email: "visitor-whatsapp@goinfoev.local",
        phone: formattedWhatsapp,
        subject: "Visitor WhatsApp Lead",
        message: cleanPageUrl
          ? `Submitted Name & WhatsApp from website form (${cleanPageUrl}).`
          : "Submitted Name & WhatsApp from website entry form.",
        receivedAt: new Date().toISOString(),
        deliveredTo: recipients,
        status: "logged",
        source: "website",
      };

      contactInquiries.unshift(inquiry);
      saveInquiriesToDisk(inquiry);

      const contactMailConfig = getMailTransportConfig();
      if (contactMailConfig.configured && contactMailConfig.transporter) {
        try {
          await contactMailConfig.transporter.sendMail({
            from: `"goinfoEV Visitor Alert" <${contactMailConfig.fromUser}>`,
            to: primaryEmail,
            cc: secondaryEmail,
            subject: `[goinfoEV WhatsApp Lead #${leadId}] ${cleanName} (${formattedWhatsapp})`,
            text: `New Website Visitor WhatsApp Lead:

Lead ID: #${leadId}
Name: ${cleanName}
WhatsApp: ${formattedWhatsapp}
Page: ${cleanPageUrl || "/"}
Time: ${new Date().toISOString()}`,
          });
          inquiry.status = "dispatched";
          saveInquiriesToDisk(inquiry);
        } catch (mailErr: any) {
          console.warn("Visitor lead SMTP dispatch skipped:", mailErr?.message || mailErr);
        }
      }

      return res.status(201).json({
        success: true,
        leadId,
        inquiry: {
          id: inquiry.id,
          name: inquiry.name,
          phone: inquiry.phone,
          receivedAt: inquiry.receivedAt,
        },
      });
    } catch (err: any) {
      console.error("Error in /api/leads/visitor:", err);
      return res.status(500).json({ error: "Unable to save your WhatsApp details right now. Please try again." });
    }
  });

  // Get Inquiries (Admin only)
  app.get("/api/contact/inquiries", requireAdminAuth, (_req, res) => {
    const pendingCount = contactInquiries.filter((i) => i.status === "logged" || i.status === "dispatched").length;
    const calledCount = contactInquiries.filter((i) => i.status === "called").length;
    const resolvedCount = contactInquiries.filter((i) => i.status === "resolved").length;
    res.json({
      count: contactInquiries.length,
      inquiries: contactInquiries,
      stats: {
        total: contactInquiries.length,
        pending: pendingCount,
        called: calledCount,
        resolved: resolvedCount,
      },
    });
  });

  // Manually Log Call / Callback Request (Admin only)
  app.post("/api/contact/inquiries/manual", requireAdminAuth, (req, res) => {
    const cleanName = sanitizeText(req.body?.name, 120);
    const cleanPhone = sanitizeText(req.body?.phone, 40);
    const cleanEmail = sanitizeText(req.body?.email, 160) || "phone-inquiry@goinfoev.local";
    const cleanSubject = sanitizeText(req.body?.subject, 180) || "Phone Call Request";
    const cleanMessage = sanitizeText(req.body?.message, 4000) || "Logged manually by admin";
    const cleanNote = sanitizeText(req.body?.adminNote, 1000);
    const rawStatus = String(req.body?.status || "logged");
    const status: ContactInquiry["status"] =
      rawStatus === "called" || rawStatus === "resolved" || rawStatus === "dispatched" ? rawStatus : "logged";

    if (!cleanName || !cleanPhone) {
      return res.status(400).json({ error: "Caller name and phone number are required." });
    }

    const inquiry: ContactInquiry = {
      id: "EV-CALL-" + Math.floor(100000 + Math.random() * 900000),
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      subject: cleanSubject,
      message: cleanMessage,
      receivedAt: new Date().toISOString(),
      deliveredTo: ["Admin Manual Log"],
      status,
      ...(cleanNote ? { adminNote: cleanNote } : {}),
      updatedAt: new Date().toISOString(),
      source: "admin-manual",
    };

    contactInquiries.unshift(inquiry);
    saveInquiriesToDisk(inquiry);
    return res.status(201).json({ success: true, inquiry });
  });

  // Update Inquiry Status / Admin Note (Admin only)
  app.patch("/api/contact/inquiries/:id", requireAdminAuth, (req, res) => {
    const targetId = sanitizeText(req.params.id, 64);
    const idx = contactInquiries.findIndex((item) => item.id === targetId);
    if (idx === -1) {
      return res.status(404).json({ error: "Call request / inquiry not found." });
    }

    const existing = contactInquiries[idx];
    const allowedStatuses = new Set(["logged", "dispatched", "called", "resolved"]);
    const nextStatus =
      typeof req.body?.status === "string" && allowedStatuses.has(req.body.status)
        ? (req.body.status as ContactInquiry["status"])
        : existing.status;
    const nextNote =
      req.body?.adminNote !== undefined
        ? sanitizeText(req.body.adminNote, 1500)
        : existing.adminNote;

    contactInquiries[idx] = {
      ...existing,
      status: nextStatus,
      adminNote: nextNote,
      updatedAt: new Date().toISOString(),
    };
    saveInquiriesToDisk(contactInquiries[idx]);
    return res.json({ success: true, inquiry: contactInquiries[idx] });
  });

  // Delete Inquiry (Admin only)
  app.delete("/api/contact/inquiries/:id", requireAdminAuth, (req, res) => {
    const targetId = sanitizeText(req.params.id, 64);
    const before = contactInquiries.length;
    contactInquiries = contactInquiries.filter((item) => item.id !== targetId);
    if (contactInquiries.length === before) {
      return res.status(404).json({ error: "Inquiry not found." });
    }
    saveInquiriesToDisk(undefined, { skipDbSync: true });
    if (isMysqlConfigured()) {
      void deleteInquiryFromMysql(targetId).catch((err) =>
        console.warn("[MySQL] Inquiry delete skipped:", err?.message || err)
      );
    }
    return res.json({ success: true, id: targetId });
  });

  // ==========================================
  // CUSTOM BLOGS & EV GUIDES MANAGEMENT API
  // Persisted to custom_blogs.json & custom_guides.json
  // ==========================================
  const customBlogsFile = path.join(process.cwd(), "custom_blogs.json");
  const customGuidesFile = path.join(process.cwd(), "custom_guides.json");

  interface StoredBlogsState {
    customBlogs: any[];
    deletedIds: string[];
  }
  interface StoredGuidesState {
    customGuides: any[];
    deletedIds: string[];
  }

  let storedBlogs: StoredBlogsState = { customBlogs: [], deletedIds: [] };
  let storedGuides: StoredGuidesState = { customGuides: [], deletedIds: [] };

  try {
    if (fs.existsSync(customBlogsFile)) {
      const parsed = JSON.parse(fs.readFileSync(customBlogsFile, "utf-8"));
      if (parsed && typeof parsed === "object") {
        storedBlogs = {
          customBlogs: Array.isArray(parsed.customBlogs) ? parsed.customBlogs : [],
          deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
        };
      }
    }
  } catch (err) {
    console.warn("Could not read custom_blogs.json:", err);
  }

  try {
    if (fs.existsSync(customGuidesFile)) {
      const parsed = JSON.parse(fs.readFileSync(customGuidesFile, "utf-8"));
      if (parsed && typeof parsed === "object") {
        storedGuides = {
          customGuides: Array.isArray(parsed.customGuides) ? parsed.customGuides : [],
          deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
        };
      }
    }
  } catch (err) {
    console.warn("Could not read custom_guides.json:", err);
  }

  let pendingBlogsSync: Promise<{ ok: boolean; error?: string }> | null = null;
  let lastBlogsSyncFailed = false;

  function saveCustomBlogs() {
    try {
      fs.writeFileSync(customBlogsFile, JSON.stringify(storedBlogs, null, 2));
    } catch (err) {
      console.error("Failed to save custom_blogs.json:", err);
    }
    if (isMysqlConfigured()) {
      const syncPromise = syncBlogsStateToMysql(storedBlogs)
        .then((res) => {
          lastBlogsSyncFailed = !res.ok;
          return res;
        })
        .catch((err) => {
          lastBlogsSyncFailed = true;
          console.warn("[MySQL] Blogs sync skipped:", err?.message || err);
          return { ok: false, error: err?.message || String(err) };
        })
        .finally(() => {
          if (pendingBlogsSync === syncPromise) {
            pendingBlogsSync = null;
          }
        });
      pendingBlogsSync = syncPromise;
    }
  }

  function saveCustomGuides() {
    try {
      fs.writeFileSync(customGuidesFile, JSON.stringify(storedGuides, null, 2));
    } catch (err) {
      console.error("Failed to save custom_guides.json:", err);
    }
    if (isMysqlConfigured()) {
      void syncGuidesStateToMysql(storedGuides).catch((err) =>
        console.warn("[MySQL] Guides sync skipped:", err?.message || err)
      );
    }
  }

  const VALID_BLOG_TOOLS = new Set([
    "home",
    "products",
    "comparison",
    "savings",
    "range",
    "charging",
    "solar",
    "battery",
    "rider",
    "charging-stations",
    "blogs",
    "content",
  ]);

  function sanitizeBlogRecord(raw: any): any | null {
    if (!raw || typeof raw !== "object") return null;
    const title = sanitizeText(raw.title, 220);
    if (!title) return null;

    const rawId = sanitizeSlug(raw.id || title) || `blog-${Date.now()}`;
    const excerpt = sanitizeText(raw.excerpt, 600) || title;
    const category = sanitizeText(raw.category, 80) || "🛵 Buyer Guides";
    const readTime = sanitizeText(raw.readTime, 40) || "5 min read";
    const date =
      sanitizeText(raw.date, 40) ||
      new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" });
    const author = sanitizeText(raw.author, 100) || "goinfoEV Editorial Team";
    const relatedTool = VALID_BLOG_TOOLS.has(String(raw.relatedTool))
      ? String(raw.relatedTool)
      : "savings";
    const relatedToolLabel =
      sanitizeText(raw.relatedToolLabel, 100) || "Launch Savings Calculator";

    const rawContent = raw.content && typeof raw.content === "object" ? raw.content : {};
    const introduction =
      sanitizeText(rawContent.introduction ?? raw.introduction, 3000) || excerpt;

    const rawSections = Array.isArray(rawContent.sections)
      ? rawContent.sections
      : Array.isArray(raw.sections)
      ? raw.sections
      : [];

    const sections = rawSections
      .slice(0, 20)
      .map((sec: any) => {
        if (!sec || typeof sec !== "object") return null;
        const heading = sanitizeText(sec.heading, 200);
        const bodyRaw = Array.isArray(sec.body)
          ? sec.body
          : typeof sec.body === "string"
          ? sec.body.split(/\n{2,}/)
          : typeof sec.content === "string"
          ? sec.content.split(/\n{2,}/)
          : [];
        const body = bodyRaw
          .map((p: unknown) => sanitizeText(p, 4000))
          .filter(Boolean)
          .slice(0, 20);
        const callout = sanitizeText(sec.callout, 1000) || undefined;
        let table: { headers: string[]; rows: string[][] } | undefined;
        if (sec.table && Array.isArray(sec.table.headers) && Array.isArray(sec.table.rows)) {
          table = {
            headers: sec.table.headers.map((h: unknown) => sanitizeText(h, 120)).slice(0, 10),
            rows: sec.table.rows
              .slice(0, 30)
              .map((r: unknown[]) =>
                Array.isArray(r) ? r.map((c) => sanitizeText(c, 250)).slice(0, 10) : []
              ),
          };
        }
        let secImage: string | undefined;
        const rawSecImg = typeof sec.image === "string" ? sec.image.trim() : "";
        if (rawSecImg) {
          if (rawSecImg.startsWith("data:image/")) {
            const imgCheck = validateSafeImageUpload(rawSecImg);
            if (imgCheck.valid) secImage = rawSecImg;
          } else if (/^(\/uploads\/|\/assets\/|https?:\/\/)/i.test(rawSecImg)) {
            secImage = rawSecImg.slice(0, 500);
          }
        }
        const secImageCaption = sanitizeText(sec.imageCaption, 180) || undefined;
        if (!heading && body.length === 0 && !table && !secImage) return null;
        return {
          heading: heading || "Detailed Breakdown",
          body: body.length > 0 ? body : [introduction],
          ...(callout ? { callout } : {}),
          ...(table ? { table } : {}),
          ...(secImage ? { image: secImage } : {}),
          ...(secImage && secImageCaption ? { imageCaption: secImageCaption } : {}),
        };
      })
      .filter(Boolean);

    if (sections.length === 0) {
      sections.push({
        heading: "Key Insights",
        body: [introduction],
      });
    }

    const rawTakeaways = Array.isArray(rawContent.takeaways)
      ? rawContent.takeaways
      : Array.isArray(raw.takeaways)
      ? raw.takeaways
      : [];
    const takeaways = rawTakeaways
      .map((t: unknown) => sanitizeText(t, 400))
      .filter(Boolean)
      .slice(0, 15);

    const seoTitle = sanitizeText(raw.seoTitle, 140) || undefined;
    const seoDescription = sanitizeText(raw.seoDescription, 320) || undefined;
    const seoKeywords = sanitizeText(raw.seoKeywords || raw.keywords, 300) || undefined;

    let coverImage: string | undefined;
    const rawCover = typeof raw.coverImage === "string"
      ? raw.coverImage.trim()
      : typeof raw.image === "string"
      ? raw.image.trim()
      : "";
    if (rawCover) {
      if (rawCover.startsWith("data:image/")) {
        if (rawCover.length < 8_000_000) {
          coverImage = rawCover;
        } else {
          const imgCheck = validateSafeImageUpload(rawCover);
          if (imgCheck.valid && imgCheck.buffer && imgCheck.ext) {
            try {
              const safePrefix = rawId.replace(/[^a-z0-9_-]/g, "_").slice(0, 50) || "blog";
              const imgFilename = `blog-${safePrefix}-${Date.now()}.${imgCheck.ext}`;
              const destPath = path.resolve(publicUploadsDir, imgFilename);
              if (destPath.startsWith(path.resolve(publicUploadsDir) + path.sep)) {
                fs.writeFileSync(destPath, imgCheck.buffer);
                void saveMediaUploadToMysql(imgFilename, mimeTypeFromExt(imgCheck.ext), imgCheck.buffer);
                coverImage = `/uploads/${imgFilename}`;
              }
            } catch {
              coverImage = rawCover;
            }
          }
        }
      } else if (/^(\/uploads\/|\/assets\/|https?:\/\/)/i.test(rawCover)) {
        coverImage = rawCover.slice(0, 500);
      }
    }

    return {
      id: rawId,
      title,
      excerpt,
      category,
      readTime,
      date,
      author,
      relatedTool,
      relatedToolLabel,
      featured: Boolean(raw.featured),
      ...(seoTitle ? { seoTitle } : {}),
      ...(seoDescription ? { seoDescription } : {}),
      ...(seoKeywords ? { seoKeywords } : {}),
      ...(coverImage ? { coverImage } : {}),
      content: {
        introduction,
        sections,
        takeaways: takeaways.length > 0 ? takeaways : [excerpt],
      },
    };
  }

  function sanitizeGuideRecord(raw: any): any | null {
    if (!raw || typeof raw !== "object") return null;
    const title = sanitizeText(raw.title, 220);
    if (!title) return null;

    const rawId = sanitizeSlug(raw.id || title) || `guide-${Date.now()}`;
    const catStr = String(raw.category || "").toLowerCase();
    const category: "battery" | "maintenance" = catStr.includes("maint") ? "maintenance" : "battery";
    const readTime = sanitizeText(raw.readTime, 40) || "5 min read";
    const summary = sanitizeText(raw.summary, 1000) || title;

    const highlights = (Array.isArray(raw.highlights) ? raw.highlights : [])
      .map((h: unknown) => sanitizeText(h, 400))
      .filter(Boolean)
      .slice(0, 15);

    const sections = (Array.isArray(raw.sections) ? raw.sections : [])
      .slice(0, 20)
      .map((sec: any) => {
        if (!sec || typeof sec !== "object") return null;
        const heading = sanitizeText(sec.heading, 200);
        const content = sanitizeText(sec.content, 4000) || undefined;
        const bullets = Array.isArray(sec.bullets)
          ? sec.bullets.map((b: unknown) => sanitizeText(b, 500)).filter(Boolean).slice(0, 20)
          : undefined;
        if (!heading && !content && (!bullets || bullets.length === 0)) return null;
        return {
          heading: heading || "Guide Details",
          ...(content ? { content } : {}),
          ...(bullets && bullets.length > 0 ? { bullets } : {}),
        };
      })
      .filter(Boolean);

    if (sections.length === 0) {
      sections.push({
        heading: "Overview",
        content: summary,
      });
    }

    const quickTip = sanitizeText(raw.quickTip, 600) || undefined;
    const specsTable = Array.isArray(raw.specsTable)
      ? raw.specsTable
          .slice(0, 20)
          .map((row: any) => {
            if (!row || typeof row !== "object") return null;
            const label = sanitizeText(row.label, 120);
            const value = sanitizeText(row.value, 240);
            return label && value ? { label, value } : null;
          })
          .filter(Boolean)
      : undefined;

    return {
      id: rawId,
      title,
      category,
      readTime,
      summary,
      highlights: highlights.length > 0 ? highlights : [summary],
      sections,
      ...(quickTip ? { quickTip } : {}),
      ...(specsTable && specsTable.length > 0 ? { specsTable } : {}),
    };
  }

  function mergeBlogsState(state: StoredBlogsState) {
    const deletedSet = new Set(state.deletedIds);
    const customMap = new Map<string, any>();
    for (const b of state.customBlogs) {
      if (b && b.id && !deletedSet.has(b.id)) {
        customMap.set(b.id, b);
      }
    }
    const baseFiltered = ALL_BLOG_POSTS.filter((b) => !deletedSet.has(b.id) && !customMap.has(b.id));
    return sortBlogsLatestFirst([...Array.from(customMap.values()), ...baseFiltered]);
  }

  function getMergedServerBlogs() {
    return mergeBlogsState(storedBlogs);
  }

  async function getLiveServerBlogsState(): Promise<StoredBlogsState> {
    if (isMysqlConfigured()) {
      try {
        if (pendingBlogsSync) {
          await pendingBlogsSync;
        }
        const liveData = await fetchSitemapDataFromMysql();
        if (liveData.ok && liveData.hasBlogsData && !lastBlogsSyncFailed) {
          storedBlogs = liveData.blogsState;
        }
      } catch (err: any) {
        console.warn("[MySQL] Live blogs read fallback:", err?.message || err);
      }
    }
    return storedBlogs;
  }

  // Public Blogs endpoint (always returns ALL live published blogs, no hard cap)
  app.get("/api/blogs", async (_req, res) => {
    const liveBlogsState = await getLiveServerBlogsState();
    const totalPublished = mergeBlogsState(liveBlogsState).length;
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");
    res.json({
      customBlogs: liveBlogsState.customBlogs,
      deletedIds: liveBlogsState.deletedIds,
      totalPublished,
    });
  });

  // Admin: Add or Update Single Blog
  app.post("/api/admin/blogs", requireAdminAuth, (req, res) => {
    const blog = sanitizeBlogRecord(req.body);
    if (!blog) {
      return res.status(400).json({ error: "Blog title and content are required." });
    }
    storedBlogs.customBlogs = [
      blog,
      ...storedBlogs.customBlogs.filter((b) => b.id !== blog.id),
    ];
    storedBlogs.deletedIds = storedBlogs.deletedIds.filter((id) => id !== blog.id);
    saveCustomBlogs();
    return res.json({
      success: true,
      blog,
      customBlogs: storedBlogs.customBlogs,
      deletedIds: storedBlogs.deletedIds,
    });
  });

  // Admin: Bulk Upload Blogs
  app.post("/api/admin/blogs/bulk", requireAdminAuth, (req, res) => {
    const rawList = Array.isArray(req.body)
      ? req.body
      : Array.isArray(req.body?.blogs)
      ? req.body.blogs
      : [];
    if (rawList.length === 0) {
      return res.status(400).json({ error: "Provide a non-empty array of blog articles." });
    }
    if (rawList.length > 200) {
      return res.status(400).json({ error: "Maximum 200 blog posts allowed per bulk upload." });
    }

    const sanitized = rawList
      .map((item: unknown) => sanitizeBlogRecord(item))
      .filter((b: any): b is any => Boolean(b));

    if (sanitized.length === 0) {
      return res.status(400).json({ error: "No valid blog articles found in upload." });
    }

    const incomingIds = new Set(sanitized.map((b) => b.id));
    storedBlogs.customBlogs = [
      ...sanitized,
      ...storedBlogs.customBlogs.filter((b) => !incomingIds.has(b.id)),
    ];
    storedBlogs.deletedIds = storedBlogs.deletedIds.filter((id) => !incomingIds.has(id));
    saveCustomBlogs();

    return res.json({
      success: true,
      importedCount: sanitized.length,
      customBlogs: storedBlogs.customBlogs,
      deletedIds: storedBlogs.deletedIds,
    });
  });

  // Admin: Upload .ZIP Archive of Blogs (.md, .txt, .csv, .json, stripped .html, plus images)
  const blogZipUpload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 50 * 1024 * 1024, // 50 MB max zip archive
      files: 1,
    },
  });

  app.post(
    "/api/admin/blogs/upload-zip",
    requireAdminAuth,
    (req, res, next) => {
      blogZipUpload.single("file")(req, res, (err: any) => {
        if (err) {
          return res.status(400).json({
            error: err?.message || "Invalid ZIP archive upload (max 50 MB).",
          });
        }
        next();
      });
    },
    async (req, res) => {
      try {
        const uploaded = req.file;
        if (!uploaded || !uploaded.buffer) {
          return res.status(400).json({ error: "ZIP file upload ('file') is required." });
        }

        // Verify ZIP PK signature
        const buf = uploaded.buffer;
        const isZipSig =
          buf.length >= 4 &&
          buf[0] === 0x50 &&
          buf[1] === 0x4b &&
          ((buf[2] === 0x03 && buf[3] === 0x04) || (buf[2] === 0x05 && buf[3] === 0x06));

        if (!isZipSig) {
          return res.status(400).json({ error: "Uploaded file is not a valid .zip archive." });
        }

        const defaultCategory = sanitizeText(req.body?.defaultCategory, 80) || undefined;
        const author = sanitizeText(req.body?.author, 100) || undefined;
        const rawTool = sanitizeText(req.body?.relatedTool, 40);
        const relatedTool = VALID_BLOG_TOOLS.has(rawTool) ? (rawTool as any) : undefined;

        const extraction = await extractBlogsFromZipData(new Uint8Array(buf), {
          defaultCategory,
          author,
          relatedTool,
        });

        if (extraction.error && extraction.items.length === 0) {
          return res.status(400).json({ error: extraction.error });
        }

        const sanitized = extraction.items
          .slice(0, 200)
          .map((item) => sanitizeBlogRecord(item))
          .filter((b: any): b is any => Boolean(b));

        if (sanitized.length === 0) {
          return res.status(400).json({
            error: "No valid blog articles found inside the ZIP archive.",
            skippedFiles: extraction.skippedFiles,
          });
        }

        const incomingIds = new Set(sanitized.map((b) => b.id));
        storedBlogs.customBlogs = [
          ...sanitized,
          ...storedBlogs.customBlogs.filter((b) => !incomingIds.has(b.id)),
        ];
        storedBlogs.deletedIds = storedBlogs.deletedIds.filter((id) => !incomingIds.has(id));
        saveCustomBlogs();

        return res.json({
          success: true,
          importedCount: sanitized.length,
          matchedImagesCount: extraction.matchedImagesCount || 0,
          processedFiles: extraction.processedFiles,
          skippedFiles: extraction.skippedFiles,
          customBlogs: storedBlogs.customBlogs,
          deletedIds: storedBlogs.deletedIds,
        });
      } catch (err: any) {
        console.error("[BlogsZipUpload] Error:", err);
        return res.status(500).json({ error: "Failed to process ZIP archive." });
      }
    }
  );

  // Admin: Delete ALL Blogs (custom + hide all built-in)
  app.delete("/api/admin/blogs/clear-all", requireAdminAuth, (_req, res) => {
    storedBlogs.customBlogs = [];
    storedBlogs.deletedIds = Array.from(new Set([...ALL_BLOG_POSTS.map((b) => b.id)]));
    saveCustomBlogs();
    return res.json({
      success: true,
      message: "All blogs deleted successfully.",
      customBlogs: [],
      deletedIds: storedBlogs.deletedIds,
    });
  });

  // Admin: Delete/Hide Blog
  app.delete("/api/admin/blogs/:id", requireAdminAuth, (req, res) => {
    const targetId = sanitizeSlug(req.params.id);
    if (!targetId) {
      return res.status(400).json({ error: "Invalid blog ID." });
    }
    storedBlogs.customBlogs = storedBlogs.customBlogs.filter((b) => b.id !== targetId);
    const isDefault = ALL_BLOG_POSTS.some((b) => b.id === targetId);
    if (isDefault && !storedBlogs.deletedIds.includes(targetId)) {
      storedBlogs.deletedIds.push(targetId);
    }
    saveCustomBlogs();
    return res.json({
      success: true,
      id: targetId,
      customBlogs: storedBlogs.customBlogs,
      deletedIds: storedBlogs.deletedIds,
    });
  });

  // Admin: Restore Deleted Built-in Blog
  app.post("/api/admin/blogs/:id/restore", requireAdminAuth, (req, res) => {
    const targetId = sanitizeSlug(req.params.id);
    storedBlogs.deletedIds = storedBlogs.deletedIds.filter((id) => id !== targetId);
    saveCustomBlogs();
    return res.json({
      success: true,
      id: targetId,
      customBlogs: storedBlogs.customBlogs,
      deletedIds: storedBlogs.deletedIds,
    });
  });

  // Public Guides endpoint
  app.get("/api/guides", (_req, res) => {
    res.json({
      customGuides: storedGuides.customGuides,
      deletedIds: storedGuides.deletedIds,
    });
  });

  // Admin: Add or Update Single Guide
  app.post("/api/admin/guides", requireAdminAuth, (req, res) => {
    const guide = sanitizeGuideRecord(req.body);
    if (!guide) {
      return res.status(400).json({ error: "Guide title and summary are required." });
    }
    storedGuides.customGuides = [
      guide,
      ...storedGuides.customGuides.filter((g) => g.id !== guide.id),
    ];
    storedGuides.deletedIds = storedGuides.deletedIds.filter((id) => id !== guide.id);
    saveCustomGuides();
    return res.json({
      success: true,
      guide,
      customGuides: storedGuides.customGuides,
      deletedIds: storedGuides.deletedIds,
    });
  });

  // Admin: Bulk Upload Guides
  app.post("/api/admin/guides/bulk", requireAdminAuth, (req, res) => {
    const rawList = Array.isArray(req.body)
      ? req.body
      : Array.isArray(req.body?.guides)
      ? req.body.guides
      : [];
    if (rawList.length === 0) {
      return res.status(400).json({ error: "Provide a non-empty array of guides." });
    }
    if (rawList.length > 200) {
      return res.status(400).json({ error: "Maximum 200 guides allowed per bulk upload." });
    }

    const sanitized = rawList
      .map((item: unknown) => sanitizeGuideRecord(item))
      .filter((g: any): g is any => Boolean(g));

    if (sanitized.length === 0) {
      return res.status(400).json({ error: "No valid guides found in upload." });
    }

    const incomingIds = new Set(sanitized.map((g) => g.id));
    storedGuides.customGuides = [
      ...sanitized,
      ...storedGuides.customGuides.filter((g) => !incomingIds.has(g.id)),
    ];
    storedGuides.deletedIds = storedGuides.deletedIds.filter((id) => !incomingIds.has(id));
    saveCustomGuides();

    return res.json({
      success: true,
      importedCount: sanitized.length,
      customGuides: storedGuides.customGuides,
      deletedIds: storedGuides.deletedIds,
    });
  });

  // Admin: Delete/Hide Guide
  app.delete("/api/admin/guides/:id", requireAdminAuth, (req, res) => {
    const targetId = sanitizeSlug(req.params.id);
    if (!targetId) {
      return res.status(400).json({ error: "Invalid guide ID." });
    }
    storedGuides.customGuides = storedGuides.customGuides.filter((g) => g.id !== targetId);
    if (!storedGuides.deletedIds.includes(targetId)) {
      storedGuides.deletedIds.push(targetId);
    }
    saveCustomGuides();
    return res.json({
      success: true,
      id: targetId,
      customGuides: storedGuides.customGuides,
      deletedIds: storedGuides.deletedIds,
    });
  });

  // Admin: Restore Deleted Built-in Guide
  app.post("/api/admin/guides/:id/restore", requireAdminAuth, (req, res) => {
    const targetId = sanitizeSlug(req.params.id);
    storedGuides.deletedIds = storedGuides.deletedIds.filter((id) => id !== targetId);
    saveCustomGuides();
    return res.json({
      success: true,
      id: targetId,
      customGuides: storedGuides.customGuides,
      deletedIds: storedGuides.deletedIds,
    });
  });

  // Inventory API (Admin only)
  app.get("/api/inventory", requireAdminAuth, (req, res) => {
    res.json(inventory);
  });

  app.post("/api/inventory", requireAdminAuth, (req, res) => {
    const { name, cat, price, qty, alert } = req.body;
    const newItem: InventoryItem = {
      id: "inv-" + Date.now(),
      name: sanitizeText(name, 120) || "New Product",
      cat: sanitizeText(cat, 60) || "General",
      price: Number(price) || 0,
      qty: Number(qty) || 0,
      alert: Number(alert) || 5
    };
    inventory.unshift(newItem);
    res.status(201).json(newItem);
  });

  app.put("/api/inventory/:id", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    const index = inventory.findIndex(item => item.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Item not found" });
    }
    const existing = inventory[index];
    inventory[index] = {
      ...existing,
      name: req.body.name !== undefined ? sanitizeText(req.body.name, 120) : existing.name,
      cat: req.body.cat !== undefined ? sanitizeText(req.body.cat, 60) : existing.cat,
      price: req.body.price !== undefined ? Number(req.body.price) : existing.price,
      qty: req.body.qty !== undefined ? Number(req.body.qty) : existing.qty,
      alert: req.body.alert !== undefined ? Number(req.body.alert) : existing.alert
    };
    res.json(inventory[index]);
  });

  app.delete("/api/inventory/:id", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    inventory = inventory.filter(item => item.id !== id);
    res.json({ success: true, id });
  });

  // ==========================================
  // SUBSCRIPTIONS & CALCULATOR ACCESS CONTROL
  // ==========================================
  interface UsageLogItem {
    toolName: string;
    timestamp: string;
  }

  interface SubscriptionRecord {
    id: string;
    name: string;
    identifier: string; // phone or email
    authType: "phone" | "email";
    password?: string;
    status: "free" | "pending" | "approved" | "disallowed";
    plan?: "monthly" | "annual";
    planName?: string;
    amount?: number;
    paymentMethod?: "easypaisa" | "jazzcash" | "bank";
    trxId?: string;
    notes?: string;
    freeUsesCount: number; // 0 to 7
    usageLogs?: UsageLogItem[];
    createdAt: string;
    updatedAt: string;
    approvedAt?: string;
    disallowedAt?: string;
    disallowedReason?: string;
  }

  interface PaymentConfigRecord {
    easypaisa: {
      title: string;
      number: string;
      instructions: string;
      enabled: boolean;
    };
    jazzcash: {
      title: string;
      number: string;
      instructions: string;
      enabled: boolean;
      qrCodeUrl?: string;
    };
    bank: {
      bankName: string;
      title: string;
      accountNumber: string;
      iban: string;
      instructions: string;
      enabled: boolean;
    };
    pricing: {
      monthlyPKR: number;
      annualPKR: number;
      maxFreeUses: number;
    };
    supportPhone: string;
    supportWhatsApp: string;
  }

  const subscriptionsFile = path.join(process.cwd(), "subscriptions.json");
  const paymentConfigFile = path.join(process.cwd(), "payment-config.json");

  // Default Payment Configuration (Can be changed dynamically by Admin)
  let paymentConfig: PaymentConfigRecord = {
    easypaisa: {
      title: "goinfoEV / Hamdan Mirza",
      number: "0300-7394000",
      instructions: "Send exact amount via EasyPaisa App or USSD code *786# and paste TRX ID here.",
      enabled: false
    },
    jazzcash: {
      title: "goinfoEV / Hamdan Mirza",
      number: "0300-7394000",
      instructions: "Scan the QR code in JazzCash app or send to mobile account, then copy the 12-digit TID.",
      enabled: true,
      qrCodeUrl: "/assets/aistudio/jazzcash_qr.jpeg"
    },
    bank: {
      bankName: "Meezan Bank Ltd. (Raast Supported)",
      title: "goinfoEV Pakistan",
      accountNumber: "0102-0109283741",
      iban: "PK64MEZN0000123456789012",
      instructions: "Transfer to Meezan Bank or send via Raast ID with instant confirmation.",
      enabled: false
    },
    pricing: {
      monthlyPKR: 499,
      annualPKR: 2499,
      maxFreeUses: 7
    },
    supportPhone: "0300-7394000",
    supportWhatsApp: "0300-7394000"
  };

  // Load payment configuration from disk if present
  try {
    if (fs.existsSync(paymentConfigFile)) {
      const data = fs.readFileSync(paymentConfigFile, "utf-8");
      const parsed = JSON.parse(data);
      if (parsed && typeof parsed === "object") {
        paymentConfig = { ...paymentConfig, ...parsed };
      }
    } else {
      fs.writeFileSync(paymentConfigFile, JSON.stringify(paymentConfig, null, 2));
    }
  } catch (err) {
    console.warn("Could not read/write payment-config.json:", err);
  }

  function savePaymentConfig() {
    try {
      fs.writeFileSync(paymentConfigFile, JSON.stringify(paymentConfig, null, 2));
    } catch (err) {
      console.error("Failed to save payment-config.json:", err);
    }
    if (isMysqlConfigured()) {
      void savePaymentConfigToMysql(paymentConfig).catch((err) =>
        console.warn("[MySQL] Payment config sync skipped:", err?.message || err)
      );
    }
  }


  // Initial seed subscriptions
  let subscriptions: SubscriptionRecord[] = [
    {
      id: "sub-101",
      name: "Tariq Mehmood",
      identifier: "0300-5544332",
      authType: "phone",
      status: "approved",
      plan: "monthly",
      planName: "Monthly Unlimited Pro",
      amount: 499,
      paymentMethod: "easypaisa",
      trxId: "EP-98241034",
      notes: "Paid via EasyPaisa - Rider in Lahore",
      freeUsesCount: 7,
      createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 46).toISOString(),
      approvedAt: new Date(Date.now() - 3600000 * 46).toISOString()
    },
    {
      id: "sub-102",
      name: "Zeeshan Ali (Bykea Rider)",
      identifier: "zeeshan.rider@gmail.com",
      authType: "email",
      status: "pending",
      plan: "annual",
      planName: "Annual Full Suite Pro",
      amount: 2499,
      paymentMethod: "jazzcash",
      trxId: "JC-74198205",
      notes: "Transferred via JazzCash mobile app",
      freeUsesCount: 7,
      createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 6).toISOString()
    },
    {
      id: "sub-103",
      name: "Bilal Ahmed",
      identifier: "0321-9876543",
      authType: "phone",
      status: "pending",
      plan: "monthly",
      planName: "Monthly Unlimited Pro",
      amount: 499,
      paymentMethod: "bank",
      trxId: "MEZN-44910283",
      notes: "Meezan Bank Raast transfer",
      freeUsesCount: 7,
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 2).toISOString()
    },
    {
      id: "sub-104",
      name: "Usman Farooq",
      identifier: "0345-1234567",
      authType: "phone",
      status: "disallowed",
      plan: "monthly",
      planName: "Monthly Unlimited Pro",
      amount: 499,
      paymentMethod: "easypaisa",
      trxId: "EP-00000000",
      notes: "Duplicate or invalid transaction",
      disallowedReason: "TRX ID not found in bank statement",
      freeUsesCount: 7,
      createdAt: new Date(Date.now() - 3600000 * 72).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 50).toISOString(),
      disallowedAt: new Date(Date.now() - 3600000 * 50).toISOString()
    }
  ];

  // Load subscriptions from disk if present
  try {
    if (fs.existsSync(subscriptionsFile)) {
      const data = fs.readFileSync(subscriptionsFile, "utf-8");
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        subscriptions = parsed;
      }
    } else {
      fs.writeFileSync(subscriptionsFile, JSON.stringify(subscriptions, null, 2));
    }
  } catch (err) {
    console.warn("Could not read/write subscriptions.json:", err);
  }

  function saveSubscriptions(singleSub?: SubscriptionRecord, opts?: { skipDbSync?: boolean }) {
    try {
      fs.writeFileSync(subscriptionsFile, JSON.stringify(subscriptions, null, 2));
    } catch (err) {
      console.error("Failed to save subscriptions.json:", err);
    }
    if (!opts?.skipDbSync && isMysqlConfigured()) {
      if (singleSub) {
        void upsertSubscriptionToMysql(singleSub).catch((err) =>
          console.warn("[MySQL] Subscription upsert skipped:", err?.message || err)
        );
      } else {
        void syncSubscriptionsToMysql(subscriptions).catch((err) =>
          console.warn("[MySQL] Subscriptions sync skipped:", err?.message || err)
        );
      }
    }
  }

  function sanitizeSubscriptionRecord(u: SubscriptionRecord) {
    const { password: _pwd, ...safeRecord } = u;
    return safeRecord;
  }

  function hasValidUserOrAdminAccess(req: express.Request, targetUser: SubscriptionRecord): boolean {
    const adminToken = extractAuthToken(req, ADMIN_COOKIE_NAME);
    const adminVerified = verifyAuthToken(adminToken);
    if (adminVerified?.role === "admin") return true;

    const userToken = extractAuthToken(req, USER_COOKIE_NAME);
    const userVerified = verifyAuthToken(userToken);
    if (
      userVerified?.role === "user" &&
      (userVerified.sub.toLowerCase() === targetUser.identifier.toLowerCase().trim() ||
        userVerified.sub === targetUser.id)
    ) {
      return true;
    }
    return false;
  }

  // 1. Get User Subscription Status & Usage Logs (Authenticated user or Admin only)
  app.get("/api/subscriptions/user/:identifier", (req, res) => {
    const rawId = req.params.identifier.toLowerCase().trim();
    const user = subscriptions.find(
      s => s.identifier.toLowerCase().trim() === rawId || s.id === rawId
    );
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    if (!hasValidUserOrAdminAccess(req, user)) {
      return res.status(401).json({ error: "Authentication required to view account details." });
    }
    res.json(sanitizeSubscriptionRecord(user));
  });

  // 1b. Public & Admin Endpoint: Get Payment Methods Config
  app.get("/api/payment-config", (req, res) => {
    res.json(paymentConfig);
  });

  // 1c. ADMIN: Update Payment Methods & Pricing Config
  app.put("/api/admin/payment-config", requireAdminAuth, (req, res) => {
    try {
      const newConfig = req.body;
      if (!newConfig || typeof newConfig !== "object") {
        return res.status(400).json({ error: "Invalid payment config payload" });
      }
      paymentConfig = {
        ...paymentConfig,
        ...newConfig,
        pricing: {
          ...paymentConfig.pricing,
          ...(newConfig.pricing || {})
        }
      };
      savePaymentConfig();
      res.json({ success: true, message: "Payment settings updated successfully", paymentConfig });
    } catch (err: any) {
      console.error("Failed to update payment config:", err);
      res.status(500).json({ error: "Failed to update payment configuration" });
    }
  });

  // 2. User Sign-in / Registration (Phone Only — Phone, Name, and Password Required)
  app.post("/api/subscriptions/auth", authLimiter, (req, res) => {
    try {
      const { name, identifier, password } = req.body;
      const rawPhone = sanitizeText(identifier, 40);
      if (!rawPhone) {
        return res.status(400).json({ error: "Pakistani mobile phone number is required." });
      }
      if (rawPhone.includes("@")) {
        return res.status(400).json({ error: "Email sign-in is disabled. Please use your mobile phone number." });
      }

      const digitsOnly = rawPhone.replace(/\D/g, "");
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        return res.status(400).json({ error: "Please enter a valid mobile phone number (e.g. 03001234567)." });
      }

      // Normalize Pakistani mobile numbers (e.g. 0300-1234567 -> 03001234567)
      const cleanIdentifier = digitsOnly.startsWith("92") && digitsOnly.length === 12
        ? "0" + digitsOnly.slice(2)
        : digitsOnly;

      const providedName = sanitizeText(name, 80);
      const cleanName = providedName && providedName.length >= 2
        ? providedName
        : `EV Member (${cleanIdentifier.slice(-4)})`;

      const cleanPassword = typeof password === "string" ? password.trim() : "";
      if (!cleanPassword || cleanPassword.length < 4) {
        return res.status(400).json({ error: "Password is required (at least 4 characters)." });
      }

      let existing = subscriptions.find(
        s => s.identifier.replace(/\D/g, "") === cleanIdentifier || s.identifier.toLowerCase().trim() === rawPhone.toLowerCase()
      );

      if (existing) {
        // Verify password if account has a password set
        if (existing.password) {
          if (!verifyPassword(cleanPassword, existing.password)) {
            return res.status(401).json({ error: "Incorrect password for this phone number." });
          }
          // Migrate legacy plaintext password to scrypt hash automatically
          if (!existing.password.startsWith("scrypt:")) {
            existing.password = hashPassword(cleanPassword);
          }
        } else {
          existing.password = hashPassword(cleanPassword);
        }

        existing.authType = "phone";
        existing.identifier = cleanIdentifier;
        if (providedName && providedName.length >= 2 && existing.name !== providedName) {
          existing.name = providedName;
        }
        existing.updatedAt = new Date().toISOString();
        saveSubscriptions(existing);

        const maxAgeMs = 30 * 24 * 60 * 60 * 1000;
        const token = signAuthToken({
          role: "user",
          sub: existing.identifier,
          exp: Date.now() + maxAgeMs,
        });
        setAuthCookie(res, req, USER_COOKIE_NAME, token, maxAgeMs);

        return res.json({
          message: "Signed in successfully",
          isNew: false,
          token,
          user: sanitizeSubscriptionRecord(existing),
        });
      }

      // Create new user with hashed password and 0 initial free uses
      const newUser: SubscriptionRecord = {
        id: "sub-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        name: cleanName,
        identifier: cleanIdentifier,
        authType: "phone",
        password: hashPassword(cleanPassword),
        status: "free",
        freeUsesCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      subscriptions.unshift(newUser);
      saveSubscriptions(newUser);

      const maxAgeMs = 30 * 24 * 60 * 60 * 1000;
      const token = signAuthToken({
        role: "user",
        sub: newUser.identifier,
        exp: Date.now() + maxAgeMs,
      });
      setAuthCookie(res, req, USER_COOKIE_NAME, token, maxAgeMs);

      res.status(201).json({
        message: "Account created successfully",
        isNew: true,
        token,
        user: sanitizeSubscriptionRecord(newUser),
      });
    } catch (err: any) {
      console.error("Error in /api/subscriptions/auth:", err);
      res.status(500).json({ error: "Authentication failed. Please try again." });
    }
  });

  // 3. User Submits Subscription Request (Payment details)
  app.post("/api/subscriptions/request", authLimiter, (req, res) => {
    try {
      const cleanIdentifier = sanitizeText(req.body?.identifier, 160);
      const cleanTrxId = sanitizeText(req.body?.trxId, 80);
      const cleanName = sanitizeText(req.body?.name, 80);
      const cleanNotes = sanitizeText(req.body?.notes, 400);
      const { plan, paymentMethod } = req.body;

      if (!cleanIdentifier || !cleanTrxId) {
        return res.status(400).json({ error: "Identifier (phone/email) and Transaction ID are required." });
      }

      let user = subscriptions.find(
        s => s.identifier.toLowerCase().trim() === cleanIdentifier.toLowerCase()
      );

      if (user && !hasValidUserOrAdminAccess(req, user)) {
        return res.status(401).json({ error: "Please sign in to submit payment verification for this account." });
      }

      const planType = plan === "annual" ? "annual" : "monthly";
      const amount = planType === "annual" ? 2499 : 499;
      const planName = planType === "annual" ? "Annual Full Suite Pro" : "Monthly Unlimited Pro";
      const safeMethod = paymentMethod === "jazzcash" || paymentMethod === "bank" ? paymentMethod : "easypaisa";

      if (!user) {
        // Create user if not already signed up
        user = {
          id: "sub-" + Date.now(),
          name: cleanName || (cleanIdentifier.includes("@") ? cleanIdentifier.split("@")[0] : "EV User"),
          identifier: cleanIdentifier,
          authType: cleanIdentifier.includes("@") ? "email" : "phone",
          status: "pending",
          plan: planType,
          planName,
          amount,
          paymentMethod: safeMethod,
          trxId: cleanTrxId,
          notes: cleanNotes || undefined,
          freeUsesCount: 7,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        subscriptions.unshift(user);
      } else {
        // Update existing user with pending subscription request
        user.name = cleanName || user.name;
        user.status = "pending";
        user.plan = planType;
        user.planName = planName;
        user.amount = amount;
        user.paymentMethod = safeMethod;
        user.trxId = cleanTrxId;
        user.notes = cleanNotes || user.notes;
        user.updatedAt = new Date().toISOString();
      }

      saveSubscriptions(user);

      const maxAgeMs = 30 * 24 * 60 * 60 * 1000;
      const token = signAuthToken({
        role: "user",
        sub: user.identifier,
        exp: Date.now() + maxAgeMs,
      });
      setAuthCookie(res, req, USER_COOKIE_NAME, token, maxAgeMs);

      res.status(200).json({
        success: true,
        message: "Subscription request submitted successfully! Admin will verify and activate your account.",
        token,
        user: sanitizeSubscriptionRecord(user),
      });
    } catch (err: any) {
      console.error("Error in /api/subscriptions/request:", err);
      res.status(500).json({ error: "Failed to submit subscription request." });
    }
  });

  // 4. Track Calculator Usage
  app.post("/api/subscriptions/usage", (req, res) => {
    try {
      const { identifier, toolName } = req.body;
      const MAX_FREE = paymentConfig.pricing?.maxFreeUses || 7;

      if (!identifier) {
        return res.json({ freeUsesCount: 1, remaining: 6, isLocked: false, status: "free" });
      }

      const cleanId = String(identifier).trim().toLowerCase();
      const user = subscriptions.find(s => s.identifier.toLowerCase().trim() === cleanId);

      if (user) {
        if (!hasValidUserOrAdminAccess(req, user)) {
          return res.status(401).json({ error: "Session verification required." });
        }
        if (!user.usageLogs) {
          user.usageLogs = [];
        }
        if (toolName) {
          user.usageLogs.unshift({
            toolName: sanitizeText(toolName, 100),
            timestamp: new Date().toISOString()
          });
          if (user.usageLogs.length > 50) {
            user.usageLogs = user.usageLogs.slice(0, 50);
          }
        }

        if (user.status === "approved") {
          user.updatedAt = new Date().toISOString();
          saveSubscriptions(user);
          return res.json({
            status: "approved",
            isLocked: false,
            freeUsesCount: user.freeUsesCount,
            remaining: 9999,
            hasUnlimited: true,
            user: sanitizeSubscriptionRecord(user),
          });
        }

        // Increment free use if under limit
        if (user.freeUsesCount < MAX_FREE) {
          user.freeUsesCount += 1;
          user.updatedAt = new Date().toISOString();
          saveSubscriptions(user);
        }

        const isLocked = user.freeUsesCount >= MAX_FREE;
        return res.json({
          status: user.status,
          freeUsesCount: user.freeUsesCount,
          remaining: Math.max(0, MAX_FREE - user.freeUsesCount),
          isLocked,
          hasUnlimited: false,
          user: sanitizeSubscriptionRecord(user),
        });
      }

      res.json({ status: "free", freeUsesCount: 1, remaining: 6, isLocked: false });
    } catch (err) {
      res.status(500).json({ error: "Could not track usage" });
    }
  });

  // 5. ADMIN: List all subscriptions & metrics
  app.get("/api/admin/subscriptions", requireAdminAuth, (req, res) => {
    const totalUsers = subscriptions.length;
    const pendingCount = subscriptions.filter(s => s.status === "pending").length;
    const approvedCount = subscriptions.filter(s => s.status === "approved").length;
    const disallowedCount = subscriptions.filter(s => s.status === "disallowed").length;
    const totalRevenuePKR = subscriptions
      .filter(s => s.status === "approved")
      .reduce((sum, s) => sum + (s.amount || 0), 0);

    res.json({
      stats: {
        totalUsers,
        totalRequests: subscriptions.filter(s => s.trxId).length,
        pendingCount,
        approvedCount,
        disallowedCount,
        totalRevenuePKR
      },
      subscriptions: subscriptions.map(sanitizeSubscriptionRecord)
    });
  });

  // 6. ADMIN: Allow (Approve) or Disallow (Reject) User
  app.post("/api/admin/subscriptions/:id/status", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    const { status, reason } = req.body;

    if (!["approved", "disallowed", "pending", "free"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const index = subscriptions.findIndex(s => s.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Subscription record not found" });
    }

    const item = subscriptions[index];
    item.status = status;
    item.updatedAt = new Date().toISOString();

    if (status === "approved") {
      item.approvedAt = new Date().toISOString();
      item.disallowedReason = undefined;
    } else if (status === "disallowed") {
      item.disallowedAt = new Date().toISOString();
      item.disallowedReason = sanitizeText(reason, 250) || "Subscription disallowed by Admin";
    }

    saveSubscriptions(item);
    res.json({ success: true, message: `User status changed to ${status}`, user: sanitizeSubscriptionRecord(item) });
  });

  // 7. ADMIN: Reset Free Uses (Give 7 more free uses)
  app.post("/api/admin/subscriptions/:id/reset-free", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    const user = subscriptions.find(s => s.id === id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    user.freeUsesCount = 0;
    user.updatedAt = new Date().toISOString();
    saveSubscriptions(user);
    res.json({ success: true, message: "Free calculator uses reset to 7", user: sanitizeSubscriptionRecord(user) });
  });

  // 8. ADMIN: Delete record
  app.delete("/api/admin/subscriptions/:id", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    subscriptions = subscriptions.filter(s => s.id !== id);
    saveSubscriptions(undefined, { skipDbSync: true });
    if (isMysqlConfigured()) {
      void deleteSubscriptionFromMysql(id).catch((err) =>
        console.warn("[MySQL] Subscription delete skipped:", err?.message || err)
      );
    }
    res.json({ success: true, message: "Subscription deleted successfully" });
  });

  // 9. ADMIN: Manually add new subscriber / user
  app.post("/api/admin/subscriptions/manual", requireAdminAuth, (req, res) => {
    const cleanId = sanitizeText(req.body?.identifier, 160);
    if (!cleanId) {
      return res.status(400).json({ error: "Phone number or email is required." });
    }

    const { name, plan, status, paymentMethod, trxId, notes } = req.body;
    const planType = plan === "annual" ? "annual" : "monthly";
    const amount = planType === "annual" ? 2499 : 499;

    const newSub: SubscriptionRecord = {
      id: "sub-" + Date.now(),
      name: sanitizeText(name, 80) || "Direct Subscriber",
      identifier: cleanId,
      authType: cleanId.includes("@") ? "email" : "phone",
      status: status || "approved",
      plan: planType,
      planName: planType === "annual" ? "Annual Full Suite Pro" : "Monthly Unlimited Pro",
      amount,
      paymentMethod: paymentMethod || "bank",
      trxId: sanitizeText(trxId, 80) || `ADMIN-${Math.floor(100000 + Math.random() * 900000)}`,
      notes: sanitizeText(notes, 300) || "Added directly via Admin Dashboard",
      freeUsesCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      approvedAt: status === "approved" ? new Date().toISOString() : undefined
    };

    subscriptions.unshift(newSub);
    saveSubscriptions(newSub);

    res.status(201).json({ success: true, user: sanitizeSubscriptionRecord(newSub) });
  });

  // ==========================================
  // DYNAMIC EV CATALOG & FLEET APIS
  // ==========================================
  const catalogFile = path.join(process.cwd(), "custom_catalog.json");
  let liveCatalog: EVModel[] = [...EV_MODELS];
  let catalogUpdatedAt = 0;

  try {
    if (fs.existsSync(catalogFile)) {
      const data = fs.readFileSync(catalogFile, "utf-8");
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        liveCatalog = parsed;
        catalogUpdatedAt = Math.floor(fs.statSync(catalogFile).mtimeMs || Date.now());
        console.log(`[Catalog] Loaded ${liveCatalog.length} models from custom_catalog.json`);
      }
    } else {
      fs.writeFileSync(catalogFile, JSON.stringify(liveCatalog, null, 2), "utf-8");
      catalogUpdatedAt = Date.now();
    }
  } catch (err) {
    console.warn("[Catalog] Could not load custom_catalog.json, using default EV_MODELS:", err);
  }

  function persistCatalogToDiskAndDb(opts?: {
    cleared?: boolean;
    upsertModel?: EVModel;
    sortOrder?: number;
    deleteModelId?: string;
    deferDbSync?: boolean;
  }) {
    catalogUpdatedAt = Date.now();
    fs.writeFileSync(catalogFile, JSON.stringify(liveCatalog, null, 2), "utf-8");
    if (!opts?.deferDbSync && isMysqlConfigured()) {
      if (opts?.upsertModel) {
        void upsertSingleModelToMysql(opts.upsertModel, opts.sortOrder ?? 0).catch((err) =>
          console.warn("[MySQL] EV model upsert skipped:", err?.message || err)
        );
      } else if (opts?.deleteModelId) {
        void deleteSingleModelFromMysql(opts.deleteModelId).catch((err) =>
          console.warn("[MySQL] EV model delete skipped:", err?.message || err)
        );
      } else {
        void syncCatalogToMysql(liveCatalog, {
          cleared: Boolean(opts?.cleared),
          direction: "auto",
        }).catch((err) => console.warn("[MySQL] EV catalog sync skipped:", err?.message || err));
      }
    }
  }

  // 1. Get all current catalog models
  app.get("/api/catalog/models", (req, res) => {
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");
    res.json({
      success: true,
      count: liveCatalog.length,
      models: liveCatalog,
      persisted: true,
      updatedAt: catalogUpdatedAt,
    });
  });

  // 1b. Update or upsert individual catalog model (Admin only)
  app.put("/api/catalog/models/:id", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    const updatedData = req.body;
    if (!updatedData || typeof updatedData !== "object") {
      return res.status(400).json({ error: "Invalid model payload" });
    }

    const index = liveCatalog.findIndex(m => m.id === id);
    let savedModel: EVModel;
    if (index === -1) {
      savedModel = {
        ...updatedData,
        id,
      } as EVModel;
      liveCatalog = [savedModel, ...liveCatalog];
    } else {
      savedModel = {
        ...liveCatalog[index],
        ...updatedData,
        id // preserve original id identifier
      };
      liveCatalog[index] = savedModel;
    }

    try {
      persistCatalogToDiskAndDb({ upsertModel: savedModel, sortOrder: index === -1 ? 0 : index });
      console.log(`[Catalog] ${index === -1 ? "Added" : "Updated"} product '${id}' (${savedModel.brand} ${savedModel.model}) in custom_catalog.json`);
    } catch (e: any) {
      console.error("[Catalog] Failed to write custom_catalog.json:", e);
      return res.status(500).json({ error: `Failed to persist catalog to disk: ${e?.message || "Write error"}` });
    }

    res.json({ success: true, model: savedModel, count: liveCatalog.length, updatedAt: catalogUpdatedAt });
  });

  // 1c. Delete individual catalog model (Admin only)
  app.delete("/api/catalog/models/:id", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    const targetId = String(id).trim();
    const prevCount = liveCatalog.length;
    liveCatalog = liveCatalog.filter(m => String(m?.id || '').trim() !== targetId);
    
    try {
      persistCatalogToDiskAndDb({ deleteModelId: targetId });
      console.log(`[Catalog] Deleted product '${targetId}'. Count: ${prevCount} -> ${liveCatalog.length}`);
    } catch (e: any) {
      console.error("[Catalog] Failed to write custom_catalog.json:", e);
      return res.status(500).json({ error: `Failed to persist catalog deletion: ${e?.message || "Write error"}` });
    }

    res.json({ success: true, count: liveCatalog.length, models: liveCatalog, updatedAt: catalogUpdatedAt });
  });

  // 1d. Delete entire brand fleet (Admin only)
  app.delete("/api/catalog/brands/:brand", requireAdminAuth, (req, res) => {
    const { brand } = req.params;
    const targetBrand = decodeURIComponent(String(brand)).toLowerCase().trim();
    const targetKey = normalizeBrandMatchKey(targetBrand);
    const prevCount = liveCatalog.length;
    liveCatalog = liveCatalog.filter(m => {
      const b = (m?.brand || '').toLowerCase().trim();
      return b !== targetBrand && normalizeBrandMatchKey(b) !== targetKey;
    });
    const removedCount = prevCount - liveCatalog.length;

    try {
      persistCatalogToDiskAndDb({ cleared: liveCatalog.length === 0 });
      console.log(`[Catalog] Deleted brand fleet '${brand}' (${removedCount} models removed). Count: ${liveCatalog.length}`);
    } catch (e: any) {
      console.error("[Catalog] Failed to write custom_catalog.json:", e);
      return res.status(500).json({ error: `Failed to persist brand fleet deletion: ${e?.message || "Write error"}` });
    }

    res.json({ success: true, removedCount, count: liveCatalog.length, models: liveCatalog, updatedAt: catalogUpdatedAt });
  });

  // 1e. Delete ALL brand fleets / Clear catalog (Admin only)
  app.delete("/api/catalog/clear", requireAdminAuth, (req, res) => {
    liveCatalog = [];
    try {
      persistCatalogToDiskAndDb({ cleared: true });
      console.log(`[Catalog] Cleared all models from custom_catalog.json`);
    } catch (e: any) {
      console.error("[Catalog] Failed to write custom_catalog.json:", e);
      return res.status(500).json({ error: `Failed to persist catalog clear: ${e?.message || "Write error"}` });
    }
    res.json({ success: true, count: 0, models: [], persisted: true, updatedAt: catalogUpdatedAt });
  });

  // 1c. Direct Image File Upload API (Admin only, raster formats & magic-byte verified)
  app.post("/api/catalog/upload-image", requireAdminAuth, async (req, res) => {
    try {
      const { dataUrl, filename } = req.body;
      if (!dataUrl || typeof dataUrl !== "string") {
        return res.status(400).json({ error: "dataUrl is required (base64 string)" });
      }

      const validation = validateSafeImageUpload(dataUrl);
      if (!validation.valid || !validation.buffer || !validation.ext) {
        return res.status(400).json({ error: validation.error || "Invalid image file." });
      }

      const basePrefix = filename
        ? path.basename(String(filename)).replace(/[^a-zA-Z0-9_-]/g, "_").toLowerCase().slice(0, 30) || "ev-model"
        : "ev-model";
      const uniqueFilename = `${basePrefix}-${Date.now()}.${validation.ext}`;
      const destPath = path.join(publicUploadsDir, uniqueFilename);

      fs.writeFileSync(destPath, validation.buffer);
      await saveMediaUploadToMysql(uniqueFilename, mimeTypeFromExt(validation.ext), validation.buffer);
      console.log(`[Catalog] Uploaded and saved image to ${destPath}`);

      const publicUrl = `/uploads/${uniqueFilename}`;
      res.json({ success: true, url: publicUrl, filename: uniqueFilename });
    } catch (err: any) {
      console.error("[Catalog] Image upload error:", err);
      res.status(500).json({ error: `Failed to upload image: ${err?.message || 'Server error'}` });
    }
  });

  // 2. Admin save full catalog models list (supports chunkMode: 'start' | 'append' for large fleets)
  app.post("/api/admin/catalog/save", requireAdminAuth, (req, res) => {
    const { models, chunkMode } = req.body;
    if (!Array.isArray(models)) {
      return res.status(400).json({ error: "models must be an array" });
    }
    if (chunkMode === "append") {
      const incomingIds = new Set(models.map((m: any) => m?.id).filter(Boolean));
      liveCatalog = [...liveCatalog.filter((m: any) => !incomingIds.has(m?.id)), ...models];
    } else {
      liveCatalog = models;
    }
    try {
      persistCatalogToDiskAndDb({
        cleared: liveCatalog.length === 0,
        deferDbSync: chunkMode === "start",
      });
      console.log(`[Catalog] Saved ${liveCatalog.length} models to custom_catalog.json`);
    } catch (e: any) {
      console.error("[Catalog] Failed to write custom_catalog.json:", e);
      return res.status(500).json({ error: `Failed to persist catalog to disk: ${e?.message || "Write error"}` });
    }
    res.json({ success: true, count: liveCatalog.length, models: liveCatalog, persisted: true, updatedAt: catalogUpdatedAt });
  });

  // 2b. Import models company-wise (Admin only)
  app.post("/api/catalog/import", requireAdminAuth, (req, res) => {
    const { models: imported, mode, targetBrand } = req.body || {};
    if (!Array.isArray(imported)) {
      return res.status(400).json({ error: "models must be an array" });
    }
    liveCatalog = mergeCatalogCompanyWise(
      liveCatalog,
      imported,
      mode === "append" ? "append" : "replace",
      targetBrand
    );
    try {
      persistCatalogToDiskAndDb({ cleared: liveCatalog.length === 0 });
    } catch (e: any) {
      return res.status(500).json({ error: `Failed to persist imported models: ${e?.message || "Write error"}` });
    }
    return res.json({ success: true, count: liveCatalog.length, models: liveCatalog, updatedAt: catalogUpdatedAt });
  });

  // 3. Admin reset catalog to baseline
  app.post("/api/admin/catalog/reset", requireAdminAuth, (req, res) => {
    liveCatalog = [...EV_MODELS];
    catalogUpdatedAt = Date.now();
    try {
      if (fs.existsSync(catalogFile)) {
        fs.unlinkSync(catalogFile);
      }
      if (isMysqlConfigured()) {
        void syncCatalogToMysql(liveCatalog, { cleared: false, direction: "auto" }).catch((err) =>
          console.warn("[MySQL] Catalog reset sync skipped:", err?.message || err)
        );
      }
      console.log(`[Catalog] Reset to factory baseline (${liveCatalog.length} models)`);
    } catch (e: any) {
      console.error("[Catalog] Failed to unlink custom_catalog.json:", e);
      return res.status(500).json({ error: `Failed to reset catalog: ${e?.message || "Write error"}` });
    }
    res.json({ success: true, count: liveCatalog.length, models: liveCatalog, updatedAt: catalogUpdatedAt });
  });

  // ==========================================
  // PLATFORM SYNC & INBOUND API KEY ENDPOINTS
  // ==========================================
  const syncLimiter = createRateLimiter({
    windowMs: 10 * 60 * 1000,
    max: 30,
    keyPrefix: "fleet-sync",
    message: "Too many sync requests. Please wait a few minutes.",
  });

  const requireSyncApiKey = (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    const headerKey =
      (req.headers["x-api-key"] as string | undefined) ||
      (typeof req.headers.authorization === "string" &&
      req.headers.authorization.toLowerCase().startsWith("bearer ")
        ? req.headers.authorization.slice(7).trim()
        : "");

    if (!verifyInboundSyncApiKey(headerKey)) {
      return res.status(401).json({
        error: "Invalid or missing Sync API Key. Pass it via 'x-api-key' or 'Authorization: Bearer <key>'.",
      });
    }
    next();
  };

  // Admin: Get saved sync config & API key status (masked)
  app.get("/api/admin/sync/config", requireAdminAuth, (req, res) => {
    const origin = getRequestOrigin(req);
    const status = getSyncConfigPublicStatus();
    res.json({
      success: true,
      ...status,
      apiBaseUrl: `${origin}/api`,
      productsSyncEndpoint: `${origin}/api/products/sync`,
      productImageEndpointTemplate: `${origin}/api/products/:slug/image`,
      inboundEndpoint: `${origin}/api/v1/fleet/sync`,
      inboundReadEndpoint: `${origin}/api/v1/fleet/models`,
    });
  });

  // Admin: Save source platform URL / optional auth token
  app.post("/api/admin/sync/config", requireAdminAuth, (req, res) => {
    try {
      const { sourceUrl, sourceToken, clearToken } = req.body || {};
      const status = saveExternalSourceConfig({ sourceUrl, sourceToken, clearToken: Boolean(clearToken) });
      res.json({ success: true, ...status });
    } catch (err: any) {
      res.status(400).json({ error: err?.message || "Failed to save sync configuration." });
    }
  });

  // Admin: Generate a new Inbound API Key (plaintext returned once)
  app.post("/api/admin/sync/api-key/generate", requireAdminAuth, (req, res) => {
    try {
      const created = generateInboundSyncApiKey();
      const origin = getRequestOrigin(req);
      res.json({
        success: true,
        apiKey: created.apiKey,
        apiKeyMasked: created.masked,
        apiKeyCreatedAt: created.createdAt,
        apiBaseUrl: `${origin}/api`,
        productsSyncEndpoint: `${origin}/api/products/sync`,
        productImageEndpointTemplate: `${origin}/api/products/:slug/image`,
        inboundEndpoint: `${origin}/api/v1/fleet/sync`,
      });
    } catch (err: any) {
      res.status(500).json({ error: err?.message || "Failed to generate API key." });
    }
  });

  // Admin: Revoke generated Inbound API Key
  app.post("/api/admin/sync/api-key/revoke", requireAdminAuth, (req, res) => {
    try {
      revokeInboundSyncApiKey();
      res.json({ success: true, ...getSyncConfigPublicStatus() });
    } catch (err: any) {
      res.status(500).json({ error: err?.message || "Failed to revoke API key." });
    }
  });

  // Admin: 1-Click Company-Wise Pull Sync from User's External Platform
  app.post("/api/admin/sync/pull", requireAdminAuth, syncLimiter, async (req, res) => {
    try {
      const saved = getSavedSourceCredentials();
      const rawUrlInput = sanitizeText(req.body?.sourceUrl || saved.sourceUrl, 1000);
      const tokenInput = sanitizeText(req.body?.sourceToken || saved.sourceToken, 1000);
      const company = sanitizeText(req.body?.company || "all", 80) || "all";
      const mode: "replace" | "append" = req.body?.mode === "append" ? "append" : "replace";
      const mirrorImages = req.body?.mirrorImages !== false;
      const autoPublish = req.body?.autoPublish !== false;

      if (!rawUrlInput) {
        return res.status(400).json({
          error: "Please enter your Source Platform API / JSON URL first.",
        });
      }

      // Persist URL/token if provided in this sync request
      saveExternalSourceConfig({
        sourceUrl: rawUrlInput,
        ...(typeof req.body?.sourceToken === "string" && req.body.sourceToken.trim()
          ? { sourceToken: req.body.sourceToken }
          : {}),
      });

      // Substitute {company} or {brand} placeholder if configured in endpoint URL
      let targetUrl = rawUrlInput;
      if (/\{(company|brand)\}/i.test(targetUrl)) {
        const replacement = company.toLowerCase() === "all" ? "" : encodeURIComponent(company);
        targetUrl = targetUrl.replace(/\{(company|brand)\}/gi, replacement);
      }

      const fetchHeaders: Record<string, string> = {
        Accept: "application/json, text/csv;q=0.9, */*;q=0.8",
      };
      if (tokenInput) {
        fetchHeaders["Authorization"] = tokenInput.toLowerCase().startsWith("bearer ")
          ? tokenInput
          : `Bearer ${tokenInput}`;
        fetchHeaders["x-api-key"] = tokenInput;
      }

      const { buffer } = await safeFetchExternal(targetUrl, {
        headers: fetchHeaders,
        timeoutMs: 18000,
        maxBytes: 15 * 1024 * 1024,
      });

      const payloadText = buffer.toString("utf-8");
      const extracted = extractModelsFromExternalPayload(payloadText, company);

      if (extracted.length === 0) {
        return res.status(404).json({
          error:
            company.toLowerCase() === "all"
              ? "External platform returned 0 valid EV models. Check JSON/CSV structure."
              : `No EV models matched company "${company}" in the external platform response.`,
        });
      }

      const limitedExtracted = extracted.slice(0, 500);
      let mirroredImagesCount = 0;
      const imageCache = new Map<string, string>();
      const finalModels: EVModel[] = [];

      for (const m of limitedExtracted) {
        if (mirrorImages && m.image) {
          const mirrored = await mirrorImageToLocalUploads(
            m.image,
            `${m.brand}-${m.model}`,
            publicUploadsDir,
            imageCache
          );
          if (mirrored.mirrored) mirroredImagesCount += 1;
          finalModels.push({ ...m, image: mirrored.url || m.image });
        } else {
          finalModels.push(m);
        }
      }

      if (autoPublish) {
        liveCatalog = mergeCatalogCompanyWise(
          liveCatalog,
          finalModels,
          mode,
          company.toLowerCase() === "all" ? undefined : company
        );
        persistCatalogToDiskAndDb({ cleared: liveCatalog.length === 0 });
        recordSyncHistory(
          `Pulled ${finalModels.length} ${company === "all" ? "all-brand" : company} models (${mirroredImagesCount} images mirrored)`
        );
      }

      return res.json({
        success: true,
        published: autoPublish,
        company,
        mode,
        count: finalModels.length,
        mirroredImagesCount,
        totalCatalogCount: liveCatalog.length,
        models: finalModels,
      });
    } catch (err: any) {
      console.error("[FleetSync] Pull sync error:", err);
      return res.status(400).json({
        error: err?.message || "Failed to sync data from external platform.",
      });
    }
  });

  // Inbound API (External Platform -> This Website via x-api-key)
  app.get("/api/v1/fleet/models", requireSyncApiKey, (req, res) => {
    const brandParam = sanitizeText(req.query.brand || req.query.company, 80);
    if (!brandParam || brandParam.toLowerCase() === "all") {
      return res.json({ success: true, count: liveCatalog.length, models: liveCatalog });
    }
    const targetKey = normalizeBrandMatchKey(brandParam);
    const filtered = liveCatalog.filter((m) => normalizeBrandMatchKey(m.brand) === targetKey);
    return res.json({ success: true, brand: brandParam, count: filtered.length, models: filtered });
  });

  app.post("/api/v1/fleet/sync", requireSyncApiKey, syncLimiter, async (req, res) => {
    try {
      const body = req.body;
      const rawArray: unknown[] = Array.isArray(body)
        ? body
        : Array.isArray(body?.models)
        ? body.models
        : Array.isArray(body?.data)
        ? body.data
        : Array.isArray(body?.products)
        ? body.products
        : [];

      if (rawArray.length === 0) {
        return res.status(400).json({
          error: "Payload must include a non-empty 'models' (or 'data'/'products') array.",
        });
      }

      if (rawArray.length > 500) {
        return res.status(400).json({
          error: "Maximum 500 EV models per sync request. Sync company-by-company for large fleets.",
        });
      }

      const targetCompany = sanitizeText(body?.brand || body?.company, 80) || undefined;
      const mode: "replace" | "append" = body?.mode === "append" ? "append" : "replace";
      const mirrorImages = body?.mirrorImages !== false;

      const normalized = rawArray
        .map((item, idx) => normalizeExternalEVRecord(item, idx, targetCompany))
        .filter((m): m is EVModel => Boolean(m));

      if (normalized.length === 0) {
        return res.status(400).json({ error: "No valid EV model records found in payload." });
      }

      let mirroredImagesCount = 0;
      const imageCache = new Map<string, string>();
      const finalModels: EVModel[] = [];

      for (const m of normalized) {
        if (mirrorImages && m.image) {
          const mirrored = await mirrorImageToLocalUploads(
            m.image,
            `${m.brand}-${m.model}`,
            publicUploadsDir,
            imageCache
          );
          if (mirrored.mirrored) mirroredImagesCount += 1;
          finalModels.push({ ...m, image: mirrored.url || m.image });
        } else {
          finalModels.push(m);
        }
      }

      liveCatalog = mergeCatalogCompanyWise(liveCatalog, finalModels, mode, targetCompany);
      persistCatalogToDiskAndDb({ cleared: liveCatalog.length === 0 });

      const summaryBrand = targetCompany || finalModels[0]?.brand || "Mixed";
      recordSyncHistory(
        `Inbound API sync: ${finalModels.length} ${summaryBrand} models (${mirroredImagesCount} images saved)`
      );

      return res.json({
        success: true,
        brand: summaryBrand,
        mode,
        count: finalModels.length,
        mirroredImagesCount,
        totalCatalogCount: liveCatalog.length,
      });
    } catch (err: any) {
      console.error("[FleetSync] Inbound API push error:", err);
      return res.status(500).json({
        error: err?.message || "Failed to process inbound fleet sync.",
      });
    }
  });

  // ==========================================
  // GOINFOEV PRODUCT SYNC & IMAGE UPLOAD API
  // Base URL: /api
  // 1) POST /api/products/sync
  // 2) POST /api/products/:slug/image
  // ==========================================
  const productImageUpload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 50 * 1024 * 1024, // 50 MB max
      files: 1,
    },
  });

  app.post("/api/products/sync", requireSyncApiKey, syncLimiter, async (req, res) => {
    try {
      const body = req.body;
      const items: unknown[] | null = Array.isArray(body)
        ? body
        : Array.isArray(body?.products)
        ? body.products
        : Array.isArray(body?.models)
        ? body.models
        : null;

      if (!items || items.length === 0) {
        return res.status(400).json({
          error: "Request body must be a non-empty JSON array of product objects.",
        });
      }

      if (items.length > 5000) {
        return res.status(400).json({
          error: "Maximum 5000 products allowed per sync request.",
        });
      }

      const validItems: Array<{ slug: string; model: EVModel }> = [];
      const errors: Array<{ index: number; slug: string; error: string }> = [];

      for (let i = 0; i < items.length; i += 1) {
        const normalized = normalizeProductSyncItem(items[i]);
        if (normalized.ok === false) {
          errors.push({ index: i, slug: normalized.slug, error: normalized.error });
        } else {
          validItems.push({ slug: normalized.slug, model: normalized.model });
        }
      }

      if (validItems.length === 0) {
        return res.status(400).json({
          error: errors[0]?.error || "No valid product objects found (each item requires 'slug' and 'name').",
          errors,
        });
      }

      const { nextCatalog, results, createdCount, updatedCount } = upsertProductsBySlug(
        liveCatalog,
        validItems
      );
      liveCatalog = nextCatalog;
      persistCatalogToDiskAndDb({ cleared: liveCatalog.length === 0 });

      recordSyncHistory(
        `Product Sync API: ${createdCount} created, ${updatedCount} updated`
      );

      return res.json({
        success: true,
        created: createdCount,
        updated: updatedCount,
        totalCatalogCount: liveCatalog.length,
        results,
        ...(errors.length > 0 ? { errors } : {}),
      });
    } catch (err: any) {
      console.error("[ProductSync] Sync error:", err);
      return res.status(500).json({
        error: err?.message || "Failed to process product sync.",
      });
    }
  });

  app.post(
    "/api/products/:slug/image",
    requireSyncApiKey,
    syncLimiter,
    (req, res, next) => {
      productImageUpload.fields([
        { name: "image", maxCount: 1 },
        { name: "file", maxCount: 1 },
      ])(req, res, (err: any) => {
        if (err) {
          return res.status(400).json({
            error: err?.message || "Invalid multipart image upload.",
          });
        }
        next();
      });
    },
    async (req, res) => {
      try {
        const cleanSlug = sanitizeSlug(req.params.slug);
        if (!cleanSlug) {
          return res.status(400).json({ error: "Invalid product slug." });
        }

        const existingIdx = findCatalogIndexBySlug(liveCatalog, cleanSlug);
        if (existingIdx === -1) {
          return res.status(404).json({
            error: `Product with slug '${cleanSlug}' not found. Sync the product first via POST /api/products/sync.`,
          });
        }

        const filesObj = (req.files || {}) as Record<string, Express.Multer.File[]>;
        const uploadedFile = filesObj.image?.[0] || filesObj.file?.[0];
        if (!uploadedFile || !uploadedFile.buffer) {
          return res.status(400).json({
            error: "Multipart form field 'image' (transparent PNG / WEBP / JPG) is required.",
          });
        }

        const check = validateSafeImageBuffer(uploadedFile.buffer);
        if (!check.valid || !check.ext) {
          return res.status(400).json({
            error: check.error || "Invalid image file. Only valid PNG, WEBP, JPG, or GIF allowed.",
          });
        }

        const resolvedUploadsDir = path.resolve(publicUploadsDir);
        const safePrefix = cleanSlug.replace(/[^a-z0-9_-]/g, "_").slice(0, 60) || "ev-product";
        const filename = `${safePrefix}-${Date.now()}.${check.ext}`;
        const destPath = path.resolve(resolvedUploadsDir, filename);
        if (!destPath.startsWith(resolvedUploadsDir + path.sep)) {
          return res.status(400).json({ error: "Invalid upload destination path." });
        }

        fs.writeFileSync(destPath, uploadedFile.buffer);
        await saveMediaUploadToMysql(filename, mimeTypeFromExt(check.ext), uploadedFile.buffer);
        const publicUrl = `/uploads/${filename}`;
        const origin = getRequestOrigin(req);

        liveCatalog[existingIdx] = {
          ...liveCatalog[existingIdx],
          slug: cleanSlug,
          image: publicUrl,
        };
        persistCatalogToDiskAndDb({
          upsertModel: liveCatalog[existingIdx],
          sortOrder: existingIdx,
        });

        return res.json({
          success: true,
          slug: cleanSlug,
          status: "updated",
          format: check.ext,
          imageUrl: publicUrl,
          fullImageUrl: `${origin}${publicUrl}`,
        });
      } catch (err: any) {
        console.error("[ProductSync] Image upload error:", err);
        return res.status(500).json({
          error: err?.message || "Failed to upload product image.",
        });
      }
    }
  );

  // ==========================================
  // HOSTINGER MYSQL PERSISTENT SYNC & STARTUP HYDRATION
  // ==========================================
  function getLocalSyncCounts() {
    return {
      evModels: liveCatalog.length,
      customBlogs: storedBlogs.customBlogs.length,
      customGuides: storedGuides.customGuides.length,
      inquiries: contactInquiries.length,
      subscriptions: subscriptions.length,
    };
  }

  function applyPulledSnapshotToServerState(
    pulled: Awaited<ReturnType<typeof fetchAllFromMysql>>
  ) {
    const appliedDatasets: string[] = [];
    if (pulled.hasCatalogData) {
      liveCatalog = pulled.catalogCleared ? [] : pulled.models;
      catalogUpdatedAt = pulled.catalogUpdatedAt || Date.now();
      try {
        fs.writeFileSync(catalogFile, JSON.stringify(liveCatalog, null, 2), "utf-8");
      } catch {}
      appliedDatasets.push(`${liveCatalog.length} EV models`);
    }
    if (pulled.hasBlogsData) {
      storedBlogs = pulled.blogsState;
      try {
        fs.writeFileSync(customBlogsFile, JSON.stringify(storedBlogs, null, 2), "utf-8");
      } catch {}
      appliedDatasets.push(`${storedBlogs.customBlogs.length} blogs`);
    }
    if (pulled.hasGuidesData) {
      storedGuides = pulled.guidesState;
      try {
        fs.writeFileSync(customGuidesFile, JSON.stringify(storedGuides, null, 2), "utf-8");
      } catch {}
      appliedDatasets.push(`${storedGuides.customGuides.length} guides`);
    }
    if (pulled.hasInquiriesData) {
      contactInquiries = pulled.inquiries;
      try {
        fs.writeFileSync(inquiriesFilePath, JSON.stringify(contactInquiries.slice(0, 500), null, 2), "utf-8");
      } catch {}
      appliedDatasets.push(`${contactInquiries.length} inquiries`);
    }
    if (pulled.hasSubscriptionsData) {
      subscriptions = pulled.subscriptions;
      try {
        fs.writeFileSync(subscriptionsFile, JSON.stringify(subscriptions, null, 2), "utf-8");
      } catch {}
      appliedDatasets.push(`${subscriptions.length} users`);
    }
    if (pulled.paymentConfig && typeof pulled.paymentConfig === "object") {
      paymentConfig = {
        ...paymentConfig,
        ...pulled.paymentConfig,
        pricing: {
          ...paymentConfig.pricing,
          ...(pulled.paymentConfig.pricing || {}),
        },
      };
      try {
        fs.writeFileSync(paymentConfigFile, JSON.stringify(paymentConfig, null, 2), "utf-8");
      } catch {}
      appliedDatasets.push("payment settings");
    }
    if ("adminAuth" in pulled && pulled.adminAuth) {
      applyAdminAuthSnapshot(pulled.adminAuth);
    }
    return appliedDatasets;
  }

  async function hydrateAllFromMysqlAndEnsureSchema() {
    if (!isMysqlConfigured()) {
      return;
    }

    try {
      const schema = await ensureMysqlSchema();
      if (!schema.ok) {
        console.warn("[MySQL] Auto-schema notice:", schema.error);
        return;
      }

      const pulled = await fetchAllFromMysql();
      const hasAnyData =
        pulled.hasCatalogData ||
        pulled.hasBlogsData ||
        pulled.hasGuidesData ||
        pulled.hasInquiriesData ||
        pulled.hasSubscriptionsData ||
        Boolean(pulled.paymentConfig);

      if (pulled.ok && hasAnyData) {
        const applied = applyPulledSnapshotToServerState(pulled);
        console.log(`[MySQL] Auto-created/verified schema & loaded live data: ${applied.join(", ")}`);
      } else if (pulled.ok) {
        const seedRes = await pushAllToMysql(
          {
            models: liveCatalog,
            catalogCleared: liveCatalog.length === 0,
            blogsState: storedBlogs,
            guidesState: storedGuides,
            inquiries: contactInquiries,
            subscriptions,
            paymentConfig,
            adminAuth: getAdminAuthSnapshot(),
          },
          "auto"
        );
        if (seedRes.ok) {
          console.log(`[MySQL] Initialized empty Hostinger MySQL database cleanly (${seedRes.summary}).`);
        } else if (seedRes.error) {
          console.warn("[MySQL] Initial auto-seed notice:", seedRes.error);
        }
      } else if (pulled.error) {
        console.warn("[MySQL] Startup hydration notice:", pulled.error);
      }

      const mediaSync = await syncMediaUploadsWithMysql(publicUploadsDir);
      if (mediaSync.restored > 0 || mediaSync.backedUp > 0) {
        console.log(
          `[MySQL] Synced uploaded images (restored: ${mediaSync.restored}, backed up: ${mediaSync.backedUp})`
        );
      }
    } catch (err: any) {
      console.warn("[MySQL] Startup check skipped:", err?.message || err);
    }
  }

  await hydrateAllFromMysqlAndEnsureSchema();

  // Admin: Get Hostinger MySQL status, row counts & schema
  app.get("/api/admin/mysql/status", requireAdminAuth, async (_req, res) => {
    try {
      const summary = await getMysqlStatusSummary(getLocalSyncCounts());
      return res.json({ success: true, ...summary });
    } catch (err: any) {
      return res.status(500).json({ error: err?.message || "Failed to inspect Hostinger MySQL status." });
    }
  });

  // Admin: Push ALL website data into Hostinger MySQL database
  app.post("/api/admin/mysql/push", requireAdminAuth, async (_req, res) => {
    try {
      const result = await pushAllToMysql(
        {
          models: liveCatalog,
          catalogCleared: liveCatalog.length === 0,
          blogsState: storedBlogs,
          guidesState: storedGuides,
          inquiries: contactInquiries,
          subscriptions,
          paymentConfig,
          adminAuth: getAdminAuthSnapshot(),
        },
        "push"
      );

      if (!result.ok) {
        return res.status(400).json({
          error: result.error || "Failed to push data to Hostinger MySQL.",
          schemaSql: HOSTINGER_MYSQL_SCHEMA_SQL,
        });
      }

      await syncMediaUploadsWithMysql(publicUploadsDir);
      const status = await getMysqlStatusSummary(getLocalSyncCounts());
      return res.json({
        success: true,
        summary: result.summary,
        counts: result.counts,
        status,
      });
    } catch (err: any) {
      return res.status(500).json({
        error: err?.message || "Unexpected error pushing data to Hostinger MySQL.",
      });
    }
  });

  // Admin: Pull ALL website data from Hostinger MySQL into live server & disk cache
  app.post("/api/admin/mysql/pull", requireAdminAuth, async (_req, res) => {
    try {
      const pulled = await fetchAllFromMysql();
      if (!pulled.ok) {
        return res.status(400).json({
          error: pulled.error || "Failed to pull data from Hostinger MySQL.",
          schemaSql: HOSTINGER_MYSQL_SCHEMA_SQL,
        });
      }

      const applied = applyPulledSnapshotToServerState(pulled);
      if (applied.length === 0) {
        return res.status(400).json({
          error: "Hostinger MySQL tables are ready, but currently empty. Click 'Push All Data to MySQL' first.",
        });
      }

      await syncMediaUploadsWithMysql(publicUploadsDir);
      const summary = `Pulled ${applied.join(", ")} from Hostinger MySQL`;
      await recordMysqlSyncMeta({
        at: new Date().toISOString(),
        summary,
        direction: "pull",
      });

      const status = await getMysqlStatusSummary(getLocalSyncCounts());
      return res.json({
        success: true,
        summary,
        counts: getLocalSyncCounts(),
        paymentConfig,
        status,
      });
    } catch (err: any) {
      return res.status(500).json({
        error: err?.message || "Unexpected error pulling data from Hostinger MySQL.",
      });
    }
  });

  // Admin: Export database tables (all or specific tables) as downloadable JSON or MySQL SQL dump
  app.get("/api/admin/mysql/export", requireAdminAuth, async (req, res) => {
    try {
      const rawFormat = String(req.query.format || "json").trim().toLowerCase();
      if (rawFormat !== "json" && rawFormat !== "sql") {
        return res.status(400).json({ error: "Invalid export format. Use 'json' or 'sql'." });
      }

      const parsedTables = parseExportTablesParam(req.query.tables);
      if (parsedTables.ok === false) {
        return res.status(400).json({ error: parsedTables.error });
      }

      const payload = await buildExportPayload(parsedTables.tables, {
        models: liveCatalog,
        catalogCleared: liveCatalog.length === 0,
        catalogUpdatedAt,
        blogsState: storedBlogs,
        guidesState: storedGuides,
        inquiries: contactInquiries,
        subscriptions,
        paymentConfig,
      });

      const dateStamp = new Date().toISOString().slice(0, 10);
      const scopeSlug = parsedTables.tables.length === 1 ? parsedTables.tables[0] : "all-tables";
      const fileName = `goinfoev-${scopeSlug}-${dateStamp}.${rawFormat}`;

      res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
      res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);

      if (rawFormat === "sql") {
        res.setHeader("Content-Type", "application/sql; charset=utf-8");
        return res.send(formatDatabaseSqlDump(parsedTables.tables, payload));
      }

      res.setHeader("Content-Type", "application/json; charset=utf-8");
      return res.send(formatDatabaseJsonDump(payload));
    } catch (err: any) {
      return res.status(500).json({
        error: err?.message || "Failed to export database tables.",
      });
    }
  });

  // Serve static data.json if requested specifically
  app.get("/data.json", (req, res) => {
    const dataPath = path.join(process.cwd(), "public", "data.json");
    if (fs.existsSync(dataPath)) {
      res.sendFile(dataPath);
    } else {
      res.status(404).json({ error: "data.json not found" });
    }
  });

  // SEO: Dynamic robots.txt
  app.get("/robots.txt", (_req, res) => {
    res.type("text/plain").send(generateRobotsTxt(CANONICAL_ORIGIN));
  });

  // SEO: Dynamic llms.txt reflecting live catalog & published blogs
  app.get("/llms.txt", async (_req, res) => {
    let models = liveCatalog;
    let blogs = getMergedServerBlogs();

    if (isMysqlConfigured()) {
      if (pendingBlogsSync) {
        await pendingBlogsSync;
      }
      const liveData = await fetchSitemapDataFromMysql();
      if (liveData.ok) {
        if (liveData.hasCatalogData) {
          models = liveData.catalogCleared ? [] : liveData.models;
        }
        if (liveData.hasBlogsData && !lastBlogsSyncFailed) {
          blogs = mergeBlogsState(liveData.blogsState);
        }
      }
    }

    const brandCount = new Set(models.map((m) => m.brand).filter(Boolean)).size;
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.type("text/plain; charset=utf-8").send(generateLlmsTxt(CANONICAL_ORIGIN, models.length, brandCount, blogs.length));
  });

  // SEO: Dynamic sitemap.xml covering /ev, /products, tools, guides, blogs & all live EV models
  app.get("/sitemap.xml", async (_req, res) => {
    let sitemapCatalog = liveCatalog;
    let sitemapBlogs = getMergedServerBlogs();

    if (isMysqlConfigured()) {
      if (pendingBlogsSync) {
        await pendingBlogsSync;
      }
      const liveData = await fetchSitemapDataFromMysql();
      if (liveData.ok) {
        if (liveData.hasCatalogData) {
          sitemapCatalog = liveData.catalogCleared ? [] : liveData.models;
        }
        if (liveData.hasBlogsData && !lastBlogsSyncFailed) {
          sitemapBlogs = mergeBlogsState(liveData.blogsState);
        }
      }
    }

    const xml = generateSitemapXml(sitemapCatalog, sitemapBlogs, CANONICAL_ORIGIN);
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");
    res.type("application/xml; charset=utf-8").send(xml);
  });

  // Never let unmatched /api/* routes fall through to SPA HTML
  app.all("/api/*", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found." });
  });

  // Vite development middleware or production static handling
  const distPath = path.join(process.cwd(), "dist");
  const isBuiltServerCjs = path.basename(process.argv[1] || "").endsWith(".cjs");
  const isProductionMode =
    process.env.NODE_ENV === "production" ||
    (isBuiltServerCjs && fs.existsSync(path.join(distPath, "index.html")));

  if (!isProductionMode) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    // Inject dynamic route-level SEO tags & SSR content for all HTML/crawler/curl route requests in dev
    app.use(async (req, res, next) => {
      const accept = String(req.headers.accept || "");
      const wantsJsonOnly =
        accept.includes("application/json") &&
        !accept.includes("text/html") &&
        !accept.includes("*/*");
      const isHtmlNav =
        req.method === "GET" &&
        !req.path.includes(".") &&
        !req.path.startsWith("/api") &&
        !req.path.startsWith("/@") &&
        !req.path.startsWith("/src") &&
        !req.path.startsWith("/node_modules") &&
        !req.path.startsWith("/assets") &&
        !req.path.startsWith("/uploads") &&
        !wantsJsonOnly;

      if (!isHtmlNav) {
        return next();
      }

      try {
        const indexPath = path.resolve(process.cwd(), "index.html");
        const rawHtml = fs.readFileSync(indexPath, "utf-8");
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const searchStr = req.url.includes("?") ? req.url.split("?")[1] : "";
        const mergedBlogs =
          req.path.startsWith("/blogs")
            ? mergeBlogsState(await getLiveServerBlogsState())
            : getMergedServerBlogs();
        const resolvedSeo = resolveSeoForPath(req.path, searchStr, CANONICAL_ORIGIN, liveCatalog, mergedBlogs);
        const ssrBodyHtml = renderSsrRootContent(req.path, searchStr, resolvedSeo, liveCatalog, mergedBlogs);
        const htmlWithSeo = injectSeoIntoHtml(transformed, resolvedSeo, ssrBodyHtml);
        return res.status(200).set({ "Content-Type": "text/html" }).end(htmlWithSeo);
      } catch (err) {
        return next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath, { index: false }));
    app.get("*", async (req, res) => {
      const indexPath = path.join(distPath, "index.html");
      try {
        const rawHtml = fs.readFileSync(indexPath, "utf-8");
        const searchStr = req.url.includes("?") ? req.url.split("?")[1] : "";
        const mergedBlogs =
          req.path.startsWith("/blogs")
            ? mergeBlogsState(await getLiveServerBlogsState())
            : getMergedServerBlogs();
        const resolvedSeo = resolveSeoForPath(req.path, searchStr, CANONICAL_ORIGIN, liveCatalog, mergedBlogs);
        const ssrBodyHtml = renderSsrRootContent(req.path, searchStr, resolvedSeo, liveCatalog, mergedBlogs);
        const htmlWithSeo = injectSeoIntoHtml(rawHtml, resolvedSeo, ssrBodyHtml);
        res.status(200).set({ "Content-Type": "text/html" }).send(htmlWithSeo);
      } catch {
        res.sendFile(indexPath);
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
