import { formatUTCDate } from "./dateUtils.js";

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/**
 * Generates subject, HTML, and plain text for a single pilot submission email.
 * Every user field is HTML-escaped to prevent injection.
 */
export function buildPilotNotificationEmail(submission) {
    const formattedDate = submission.selectedDate
        ? formatUTCDate(submission.selectedDate)
        : null;

    const submittedAt = submission.createdAt
        ? new Date(submission.createdAt).toISOString()
        : new Date().toISOString();

    const rows = [
        ["Submission ID", submission._id?.toString() || "N/A"],
        ["Full Name", submission.fullName],
        ["Work Email", submission.workEmail],
        ["Company Name", submission.companyName],
        ["Industry", submission.industry],
        ["Phone Number", submission.phone],
    ];

    if (formattedDate) {
        rows.push(["Selected Date", formattedDate]);
    }

    rows.push(["Submitted At (UTC)", submittedAt]);

    const htmlRows = rows
        .map(
            ([label, val], idx) => `
              <tr style="background-color: ${idx % 2 === 0 ? "#ffffff" : "#f8f9fb"};">
                <td style="padding: 12px 16px; border-bottom: 1px solid #e5e7eb; font-size: 13px; font-weight: 600; color: #475569; width: 38%; vertical-align: top;">
                  ${escapeHtml(label)}
                </td>
                <td style="padding: 12px 16px; border-bottom: 1px solid #e5e7eb; font-size: 14px; color: #0f172a; word-break: break-word;">
                  ${
                      label === "Work Email"
                          ? `<a href="mailto:${escapeHtml(val)}" style="color: #1e1656; text-decoration: none;">${escapeHtml(val)}</a>`
                          : escapeHtml(val)
                  }
                </td>
              </tr>`
        )
        .join("");

    const text = [
        "New Free Pilot Request",
        "----------------------",
        ...rows.map(([label, val]) => `${label}: ${val}`),
    ].join("\n");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Pilot Submission</title>
</head>
<body style="margin: 0; padding: 24px; background-color: #f3f4f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);">
    <tr>
      <td style="background-color: #1e1656; padding: 24px 28px; color: #ffffff;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #c7d2fe;">
          IAN Pilot Request
        </p>
        <h1 style="margin: 6px 0 0; font-size: 20px; font-weight: 700; line-height: 1.3;">
          New Free Pilot Submission
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding: 24px 28px;">
        <p style="margin: 0 0 18px; font-size: 14px; color: #475569; line-height: 1.5;">
          A new pilot request was submitted through the PilotModal form. All submitted details are listed below:
        </p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; border-collapse: collapse;">
          ${htmlRows}
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding: 16px 28px; background-color: #f8fafc; border-top: 1px solid #e5e7eb; font-size: 12px; color: #64748b;">
        This is an automated internal notification. Do not reply directly to this email.
      </td>
    </tr>
  </table>
</body>
</html>`;

    const subject = `New Pilot Request: ${submission.companyName} — ${submission.fullName}`;

    return { subject, html, text };
}
