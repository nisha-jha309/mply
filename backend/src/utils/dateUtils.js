/**
 * Parses a calendar date string (YYYY-MM-DD) into a UTC midnight Date
 * so that the calendar date is preserved without timezone shifting.
 * Returns null when no date is provided.
 * Throws an Error when the format or calendar date is invalid.
 */
export function parseCalendarDateToUTC(value) {
    if (value === undefined || value === null || String(value).trim() === "") {
        return null;
    }

    const str = String(value).trim();

    // Accept strict YYYY-MM-DD format (or ISO string starting with YYYY-MM-DD)
    const match = str.match(/^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/);
    if (!match) {
        throw new Error("Invalid date format. Expected YYYY-MM-DD.");
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    if (month < 1 || month > 12 || day < 1 || day > 31) {
        throw new Error("Invalid calendar date.");
    }

    const utcDate = new Date(Date.UTC(year, month - 1, day, 0, 0, 0, 0));

    // Verify no calendar overflow (e.g. 2026-02-30 -> March 2)
    if (
        utcDate.getUTCFullYear() !== year ||
        utcDate.getUTCMonth() !== month - 1 ||
        utcDate.getUTCDate() !== day
    ) {
        throw new Error("Invalid calendar date.");
    }

    return utcDate;
}

/**
 * Formats a Date stored at UTC midnight back to YYYY-MM-DD without shifting.
 */
export function formatUTCDate(date) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
        return null;
    }
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, "0");
    const d = String(date.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}
