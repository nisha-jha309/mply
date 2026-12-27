import { parseCalendarDateToUTC } from "../utils/dateUtils.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s().-]{7,25}$/;

function sanitizeText(value) {
    if (typeof value !== "string") return "";
    // Remove control characters except standard space, trim whitespace
    return value.replace(/[\u0000-\u001F\u007F]/g, "").trim();
}

export function validatePilotSubmission(req, res, next) {
    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return res.status(400).json({
            success: false,
            errorType: "VALIDATION_ERROR",
            message: "Invalid request payload.",
        });
    }

    const fullName = sanitizeText(body.fullName);
    const workEmail = sanitizeText(body.workEmail).toLowerCase();
    const companyName = sanitizeText(body.companyName);
    const industry = sanitizeText(body.industry);
    const phone = sanitizeText(body.phone);

    const errors = {};

    if (!fullName || fullName.length < 2) {
        errors.fullName = "Please enter your full name (at least 2 characters).";
    } else if (fullName.length > 120) {
        errors.fullName = "Full name cannot exceed 120 characters.";
    }

    if (!workEmail || !EMAIL_REGEX.test(workEmail) || workEmail.length > 254) {
        errors.workEmail = "Please enter a valid work email address.";
    }

    if (!companyName || companyName.length < 2) {
        errors.companyName = "Please enter your company name.";
    } else if (companyName.length > 150) {
        errors.companyName = "Company name cannot exceed 150 characters.";
    }

    if (!industry || industry.length < 2) {
        errors.industry = "Please enter your industry.";
    } else if (industry.length > 120) {
        errors.industry = "Industry cannot exceed 120 characters.";
    }

    if (!phone || !PHONE_REGEX.test(phone)) {
        errors.phone = "Please enter a valid phone number.";
    }

    // Optional date support (accepts `selectedDate` or `date`)
    let selectedDate = null;
    const rawDate = body.selectedDate ?? body.date;
    if (rawDate !== undefined && rawDate !== null && String(rawDate).trim() !== "") {
        try {
            selectedDate = parseCalendarDateToUTC(rawDate);
        } catch (err) {
            errors.selectedDate = err.message;
        }
    }

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({
            success: false,
            errorType: "VALIDATION_ERROR",
            message: "Please fix the highlighted fields and try again.",
            errors,
        });
    }

    // Extract optional idempotency key from header (preferred) or body
    const rawKey = req.get("Idempotency-Key") || body.idempotencyKey;
    const idempotencyKey =
        typeof rawKey === "string" && rawKey.trim().length > 0
            ? sanitizeText(rawKey).slice(0, 128)
            : undefined;

    req.validatedSubmission = {
        fullName,
        workEmail,
        companyName,
        industry,
        phone,
        selectedDate,
        ...(idempotencyKey ? { idempotencyKey } : {}),
    };

    return next();
}
