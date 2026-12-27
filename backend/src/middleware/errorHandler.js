export function notFoundHandler(req, res) {
    res.status(404).json({
        success: false,
        errorType: "NOT_FOUND",
        message: "The requested endpoint does not exist.",
    });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
    // Malformed JSON payload from express.json()
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            success: false,
            errorType: "VALIDATION_ERROR",
            message: "Malformed JSON in request body.",
        });
    }

    // CORS rejection
    if (err.message === "Not allowed by CORS") {
        return res.status(403).json({
            success: false,
            errorType: "CORS_ERROR",
            message: "Origin is not allowed by CORS policy.",
        });
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        const errors = {};
        for (const [key, val] of Object.entries(err.errors || {})) {
            errors[key] = val.message;
        }
        return res.status(400).json({
            success: false,
            errorType: "VALIDATION_ERROR",
            message: "Submitted data failed validation.",
            errors,
        });
    }

    // Log server-side error details (never leak stack traces/secrets to clients)
    console.error("[API Error]", err.message || err);

    const statusCode = err.statusCode || 500;
    const isDbError =
        err.code === "DB_CONFIG_ERROR" ||
        err.name?.startsWith("Mongo") ||
        err.name === "MongooseServerSelectionError";

    return res.status(statusCode).json({
        success: false,
        errorType: isDbError ? "DATABASE_ERROR" : "SERVER_ERROR",
        message: isDbError
            ? "Could not save your request due to a database error. Please try again."
            : "An unexpected server error occurred. Please try again.",
    });
}
