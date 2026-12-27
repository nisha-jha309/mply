import rateLimit from "express-rate-limit";

// Limits pilot form submissions per IP to reduce spam and abuse.
// Note: On Vercel serverless, in-memory rate limiting is per warm instance.
// It still protects against bursts targeting a single instance.
export const pilotSubmissionLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // max 10 requests per IP per 15 min window
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        errorType: "RATE_LIMIT_ERROR",
        message: "Too many submissions from this IP. Please try again in a few minutes.",
    },
});
