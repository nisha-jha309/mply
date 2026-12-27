import mongoose from "mongoose";

const pilotSubmissionSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, "Full name is required."],
            trim: true,
            maxlength: [120, "Full name cannot exceed 120 characters."],
        },
        workEmail: {
            type: String,
            required: [true, "Work email is required."],
            trim: true,
            lowercase: true,
            maxlength: [254, "Work email cannot exceed 254 characters."],
        },
        companyName: {
            type: String,
            required: [true, "Company name is required."],
            trim: true,
            maxlength: [150, "Company name cannot exceed 150 characters."],
        },
        industry: {
            type: String,
            required: [true, "Industry is required."],
            trim: true,
            maxlength: [120, "Industry cannot exceed 120 characters."],
        },
        phone: {
            type: String,
            required: [true, "Phone number is required."],
            trim: true,
            maxlength: [30, "Phone number cannot exceed 30 characters."],
        },
        // Optional BSON Date stored at UTC midnight to preserve calendar date without timezone shift.
        // The current PilotModal UI does not include a date picker, so this defaults to null.
        selectedDate: {
            type: Date,
            default: null,
        },
        emailStatus: {
            type: String,
            enum: ["pending", "sent", "failed"],
            default: "pending",
            required: true,
        },
        emailError: {
            type: String,
            default: null,
            select: false,
        },
        // Idempotency key to prevent duplicate submissions on retries or double-clicks
        idempotencyKey: {
            type: String,
            trim: true,
            maxlength: [128, "Idempotency key cannot exceed 128 characters."],
            index: { unique: true, sparse: true },
        },
    },
    {
        timestamps: true, // Adds createdAt and updatedAt automatically
        collection: "pilot_submissions",
    }
);

export const PilotSubmission =
    mongoose.models.PilotSubmission ||
    mongoose.model("PilotSubmission", pilotSubmissionSchema);
