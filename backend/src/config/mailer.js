import nodemailer from "nodemailer";
import { buildPilotNotificationEmail } from "../utils/emailTemplate.js";

function createTransporter() {
    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;

    if (!user || !pass) {
        throw new Error(
            "Gmail SMTP credentials (GMAIL_USER / GMAIL_APP_PASSWORD) are not configured."
        );
    }

    return nodemailer.createTransport({
        service: "gmail",
        auth: {
            user,
            pass,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
    });
}

/**
 * Sends exactly ONE notification email containing all fields of a single
 * pilot submission to the configured PILOT_NOTIFICATION_EMAIL recipient.
 */
export async function sendPilotNotificationEmail(submission) {
    const recipient = process.env.PILOT_NOTIFICATION_EMAIL;
    const sender = process.env.GMAIL_USER;

    if (!recipient) {
        throw new Error("PILOT_NOTIFICATION_EMAIL environment variable is not configured.");
    }

    const transporter = createTransporter();
    const { subject, html, text } = buildPilotNotificationEmail(submission);

    const info = await transporter.sendMail({
        from: `"IAN Pilot Requests" <${sender}>`,
        to: recipient,
        subject,
        text,
        html,
    });

    return info;
}
