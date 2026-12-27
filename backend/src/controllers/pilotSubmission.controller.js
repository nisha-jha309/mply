import { connectDB } from "../config/db.js";
import { sendPilotNotificationEmail } from "../config/mailer.js";
import { PilotSubmission } from "../models/PilotSubmission.js";

export async function createPilotSubmission(req, res, next) {
    const data = req.validatedSubmission;

    // 1. Connect to MongoDB
    try {
        await connectDB();
    } catch (dbConnectErr) {
        dbConnectErr.statusCode = 500;
        dbConnectErr.code = dbConnectErr.code || "DB_CONFIG_ERROR";
        return next(dbConnectErr);
    }

    // 2. Idempotency check (if client supplied an Idempotency-Key)
    if (data.idempotencyKey) {
        try {
            const existing = await PilotSubmission.findOne({
                idempotencyKey: data.idempotencyKey,
            }).lean();

            if (existing) {
                return res.status(200).json({
                    success: true,
                    saved: true,
                    duplicate: true,
                    submissionId: existing._id,
                    emailStatus: existing.emailStatus,
                    message:
                        existing.emailStatus === "failed"
                            ? "Your request was already saved, though the notification email could not be sent."
                            : "Your request has already been received.",
                });
            }
        } catch (err) {
            return next(err);
        }
    }

    // 3. Save submission to MongoDB FIRST with emailStatus = "pending"
    let submission;
    try {
        submission = await PilotSubmission.create({
            fullName: data.fullName,
            workEmail: data.workEmail,
            companyName: data.companyName,
            industry: data.industry,
            phone: data.phone,
            selectedDate: data.selectedDate,
            emailStatus: "pending",
            ...(data.idempotencyKey ? { idempotencyKey: data.idempotencyKey } : {}),
        });
    } catch (saveErr) {
        // Handle concurrent duplicate idempotencyKey race condition
        if (saveErr.code === 11000 && data.idempotencyKey) {
            try {
                const existing = await PilotSubmission.findOne({
                    idempotencyKey: data.idempotencyKey,
                }).lean();
                if (existing) {
                    return res.status(200).json({
                        success: true,
                        saved: true,
                        duplicate: true,
                        submissionId: existing._id,
                        emailStatus: existing.emailStatus,
                        message: "Your request has already been received.",
                    });
                }
            } catch (lookupErr) {
                return next(lookupErr);
            }
        }

        console.error("[DB Save Error]", saveErr.message || saveErr);
        return res.status(500).json({
            success: false,
            saved: false,
            errorType: "DATABASE_ERROR",
            message: "We could not save your pilot request right now. Please try again.",
        });
    }

    // 4. Send exactly ONE Gmail notification email containing all fields of this submission
    try {
        await sendPilotNotificationEmail(submission);
        submission.emailStatus = "sent";
        submission.emailError = null;
        await submission.save();

        return res.status(201).json({
            success: true,
            saved: true,
            duplicate: false,
            submissionId: submission._id,
            emailStatus: "sent",
            message: "Thanks! Your free pilot request has been received.",
        });
    } catch (emailErr) {
        console.error("[Email Delivery Error]", emailErr.message || emailErr);

        try {
            submission.emailStatus = "failed";
            submission.emailError = String(emailErr.message || "Unknown email error").slice(0, 500);
            await submission.save();
        } catch (statusUpdateErr) {
            console.error("[Email Status Update Error]", statusUpdateErr.message || statusUpdateErr);
        }

        // Return 201 because the submission IS safely stored in MongoDB,
        // while clearly signaling emailStatus: "failed" and errorType: "EMAIL_ERROR".
        return res.status(201).json({
            success: true,
            saved: true,
            duplicate: false,
            submissionId: submission._id,
            emailStatus: "failed",
            errorType: "EMAIL_ERROR",
            message:
                "Your request was saved successfully, but we could not send the email notification right now. Our team will still see your submission.",
        });
    }
}
