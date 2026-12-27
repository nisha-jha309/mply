import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import pilotSubmissionRoutes from "./routes/pilotSubmission.routes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load backend/.env locally regardless of current working directory.
// Existing process.env values (e.g. Vercel Project Settings) are never overwritten.
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = express();

// Trust first proxy (required for accurate client IP rate limiting on Vercel)
app.set("trust proxy", 1);

// Security HTTP headers
app.use(helmet());

// Parse allowed frontend origins from FRONTEND_URL (supports comma-separated list)
function getAllowedOrigins() {
    const raw = process.env.FRONTEND_URL || "";
    return raw
        .split(",")
        .map((origin) => origin.trim().replace(/\/+$/, ""))
        .filter(Boolean);
}

// Allow same-origin requests (single-domain Vercel Services & `vercel dev`)
// as well as explicit cross-origin URLs listed in FRONTEND_URL.
app.use(
    cors((req, callback) => {
        const origin = req.header("Origin");

        // Allow non-browser clients (curl, server-to-server, health checks) without Origin header
        if (!origin) {
            return callback(null, { origin: true });
        }

        const normalizedOrigin = origin.replace(/\/+$/, "");
        const allowedOrigins = getAllowedOrigins();

        if (allowedOrigins.includes(normalizedOrigin)) {
            return callback(null, {
                origin: normalizedOrigin,
                methods: ["GET", "POST", "OPTIONS"],
                allowedHeaders: ["Content-Type", "Idempotency-Key"],
                credentials: false,
            });
        }

        // Check same-origin (matching request Host / X-Forwarded-Host)
        const host = req.header("x-forwarded-host") || req.header("host");
        if (host) {
            try {
                const originHost = new URL(normalizedOrigin).host;
                const firstHost = host.split(",")[0].trim();
                if (originHost === firstHost) {
                    return callback(null, {
                        origin: normalizedOrigin,
                        methods: ["GET", "POST", "OPTIONS"],
                        allowedHeaders: ["Content-Type", "Idempotency-Key"],
                        credentials: false,
                    });
                }
            } catch {
                // Invalid Origin URL falls through to CORS rejection
            }
        }

        return callback(new Error("Not allowed by CORS"));
    })
);

// Limit JSON payload size
app.use(express.json({ limit: "20kb" }));

// Minimal health check endpoint (exposes no secrets or records)
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: "ian-pilot-backend",
    });
});

// Pilot submissions route
app.use("/api/pilot-submissions", pilotSubmissionRoutes);

// 404 & centralized error handler
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
