import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import pilotSubmissionRoutes from "./routes/pilotSubmission.routes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

dotenv.config();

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

app.use(
    cors({
        origin(origin, callback) {
            // Allow non-browser clients (curl, server-to-server, health checks) without Origin header
            if (!origin) return callback(null, true);

            const normalizedOrigin = origin.replace(/\/+$/, "");
            const allowedOrigins = getAllowedOrigins();

            if (allowedOrigins.includes(normalizedOrigin)) {
                return callback(null, true);
            }

            return callback(new Error("Not allowed by CORS"));
        },
        methods: ["GET", "POST", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Idempotency-Key"],
        credentials: false,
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
