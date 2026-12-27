import { useEffect, useRef, useState } from "react";
import { apiClient } from "../../api/client";

const INITIAL_FORM_DATA = {
    fullName: "",
    workEmail: "",
    companyName: "",
    industry: "",
    phone: "",
};

function generateIdempotencyKey() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }
    return `pilot-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export default function PilotModal({ isOpen, onClose }) {
    const [formData, setFormData] = useState(INITIAL_FORM_DATA);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState(null); // { type: 'success' | 'warning' | 'error', message: string }
    const submittingRef = useRef(false);
    const idempotencyKeyRef = useRef(generateIdempotencyKey());

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape" && !submittingRef.current) onClose();
        };
        if (isOpen) {
            document.addEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Reset idempotency key when user edits the form so an intentional new edit submits fresh
        idempotencyKeyRef.current = generateIdempotencyKey();
        if (status) setStatus(null);
    };

    const handleClose = () => {
        if (submittingRef.current) return;
        setStatus(null);
        onClose();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (submittingRef.current) return;

        submittingRef.current = true;
        setIsSubmitting(true);
        setStatus(null);

        try {
            const response = await apiClient.post("/api/pilot-submissions", formData, {
                headers: {
                    "Idempotency-Key": idempotencyKeyRef.current,
                },
            });

            const data = response.data || {};

            if (data.saved) {
                // Database storage succeeded — clear form and prepare a new idempotency key
                setFormData(INITIAL_FORM_DATA);
                idempotencyKeyRef.current = generateIdempotencyKey();

                if (data.emailStatus === "failed") {
                    setStatus({
                        type: "warning",
                        message:
                            data.message ||
                            "Your request was saved, but the notification email could not be sent right now.",
                    });
                } else {
                    setStatus({
                        type: "success",
                        message:
                            data.message ||
                            "Thanks! Your free pilot request has been received.",
                    });
                }
            } else {
                setStatus({
                    type: "error",
                    message:
                        data.message ||
                        "Could not save your request. Please try again.",
                });
            }
        } catch (err) {
            const resData = err.response?.data;
            let message =
                "Unable to reach the server. Please check your connection and try again.";

            if (resData?.errorType === "VALIDATION_ERROR") {
                const firstFieldError = resData.errors
                    ? Object.values(resData.errors)[0]
                    : null;
                message = firstFieldError || resData.message || "Please check your inputs.";
            } else if (resData?.errorType === "DATABASE_ERROR") {
                message =
                    resData.message ||
                    "Database error: your request could not be saved. Please try again.";
            } else if (resData?.errorType === "RATE_LIMIT_ERROR") {
                message =
                    resData.message ||
                    "Too many requests. Please wait a few minutes and try again.";
            } else if (resData?.message) {
                message = resData.message;
            }

            // Preserve form values on failure so the user does not lose their input
            setStatus({ type: "error", message });
        } finally {
            submittingRef.current = false;
            setIsSubmitting(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
            onClick={handleClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pilot-modal-title"
        >
            <div
                className="relative w-full max-w-md rounded-2xl bg-[#f3f3f3] p-6 shadow-2xl sm:p-8"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={handleClose}
                    disabled={isSubmitting}
                    aria-label="Close modal"
                    className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-200 hover:text-slate-800 disabled:opacity-50"
                >
                    ✕
                </button>

                {/* Header */}
                <div className="mb-6 text-center">
                    <h2
                        id="pilot-modal-title"
                        className="text-xl font-extrabold uppercase tracking-tight text-[#424242] sm:text-2xl"
                    >
                        Let&apos;s see what this looks like on your brand
                    </h2>
                    <p className="mt-2 text-sm text-[#6b7280]">
                        One artwork. A few days. No commitment. That&apos;s the whole ask.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-3.5">
                    <input
                        type="text"
                        name="fullName"
                        required
                        disabled={isSubmitting}
                        placeholder="Full Name*"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-transparent bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-500 outline-none transition focus:border-[#1e1656] disabled:opacity-60"
                    />
                    <input
                        type="email"
                        name="workEmail"
                        required
                        disabled={isSubmitting}
                        placeholder="Work Email*"
                        value={formData.workEmail}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-transparent bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-500 outline-none transition focus:border-[#1e1656] disabled:opacity-60"
                    />
                    <input
                        type="text"
                        name="companyName"
                        required
                        disabled={isSubmitting}
                        placeholder="Company Name*"
                        value={formData.companyName}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-transparent bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-500 outline-none transition focus:border-[#1e1656] disabled:opacity-60"
                    />
                    <input
                        type="text"
                        name="industry"
                        required
                        disabled={isSubmitting}
                        placeholder="Industry*"
                        value={formData.industry}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-transparent bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-500 outline-none transition focus:border-[#1e1656] disabled:opacity-60"
                    />
                    <input
                        type="tel"
                        name="phone"
                        required
                        disabled={isSubmitting}
                        placeholder="Phone number*"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-transparent bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-500 outline-none transition focus:border-[#1e1656] disabled:opacity-60"
                    />

                    {status && (
                        <div
                            role="status"
                            aria-live="polite"
                            className={`rounded-lg px-3.5 py-2.5 text-sm ${
                                status.type === "success"
                                    ? "bg-emerald-50 text-emerald-800"
                                    : status.type === "warning"
                                      ? "bg-amber-50 text-amber-800"
                                      : "bg-red-50 text-red-700"
                            }`}
                        >
                            {status.message}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="mt-2 w-full rounded-lg bg-[#1e1656] py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#140e3d] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSubmitting ? "Submitting..." : "Book Your Free Pilot"}
                    </button>
                </form>
            </div>
        </div>
    );
}