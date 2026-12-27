import React, { useState } from "react";

const faqs = [
    {
        q: "Is MPLY an AI design tool?",
        a: "No. MPLY combines AI-powered production speed with experienced human creators and QA directors to deliver brand-safe, release-ready campaign assets.",
    },
    {
        q: "What can MPLY adapt?",
        a: "We adapt digital, social, print, outdoor, POSM & retail collateral, regional languages, and video cut-downs from a single approved master creative.",
    },
    {
        q: "Can you manage multiple languages and regional offers?",
        a: "Yes. We handle translation, transcreation, regional scripts, and market-specific dealer versions including local offers, prices, addresses, and legal lines.",
    },
    {
        q: "Will our master creative remain consistent?",
        a: "Yes. Your brand guidelines, design systems, visual hierarchy, and creative intent are preserved across every single output and checked by our human QC team.",
    },
    {
        q: "How does the 24-hour challenge work?",
        a: "Share one approved master creative along with a real adaptation brief, and experience the adapted campaign output within a 24-hour turnaround.",
    },
];

export default function FaqSection() {
    const [openIdx, setOpenIdx] = useState(null);

    const toggleItem = (idx) => {
        setOpenIdx((prev) => (prev === idx ? null : idx));
    };

    return (
        <section
            id="faq"
            aria-labelledby="faq-heading"
            className="bg-white py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
                {/* Header */}
                <div className="text-center">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563eb] sm:text-xs">
                        Frequently asked questions
                    </p>
                    <h2
                        id="faq-heading"
                        className="mt-3 text-3xl font-extrabold tracking-tight text-[#081022] sm:text-4xl lg:text-[42px]"
                    >
                        Everything you need to know.
                    </h2>
                </div>

                {/* Accordion List */}
                <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
                    {faqs.map((item, idx) => {
                        const isOpen = openIdx === idx;

                        return (
                            <div key={item.q}>
                                <button
                                    type="button"
                                    onClick={() => toggleItem(idx)}
                                    aria-expanded={isOpen}
                                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-bold text-[#081022] transition hover:text-[#2563eb] sm:text-[15px]"
                                >
                                    <span>{item.q}</span>
                                    <span
                                        aria-hidden="true"
                                        className={`shrink-0 text-lg font-medium leading-none text-[#2563eb] transition-transform duration-200 ${isOpen ? "rotate-45" : ""
                                            }`}
                                    >
                                        +
                                    </span>
                                </button>

                                {isOpen && (
                                    <div className="pb-5 pr-8 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                        {item.a}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}