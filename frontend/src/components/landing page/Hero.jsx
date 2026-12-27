import React from "react";
import heroDiagram from "../../assets/hero/hero.webp"; // apni right side wali puri image yahan import karein

const trustPoints = [
    "Fast pilot",
    "Human quality control",
    "No long-term commitment",
];

export default function Hero({ onOpenModal }) {
    return (
        <section className="overflow-hidden bg-[#f8faff] py-12 sm:py-16 lg:py-20">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
                {/* Left Content */}
                <div className="lg:col-span-5">
                    {/* Eyebrow */}
                    <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#84cc16] sm:text-xs">
                        Human judgement. AI-powered production.
                    </p>

                    {/* Main Heading */}
                    <h1 className="mt-3 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#081022] sm:text-5xl lg:text-[56px]">
                        Create once.
                        <span className="mt-1 block text-[#2563eb]">
                            Multiply
                            <br />
                            everywhere.
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                        Turn one approved master creative into every format, size, language
                        and market-ready asset your campaign needs—without losing the idea.
                    </p>

                    {/* CTA Button (opens PilotModal) */}
                    <div className="mt-7">
                        <button
                            type="button"
                            onClick={onOpenModal}
                            className="inline-flex items-center gap-2 rounded-full bg-[#080f20] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-slate-800 sm:px-7 sm:py-3.5"
                        >
                            <span>Schedule a Meeting</span>
                            <span aria-hidden="true">→</span>
                        </button>
                    </div>

                    {/* Trust Points */}
                    <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium text-slate-500 sm:text-xs">
                        {trustPoints.map((point) => (
                            <li key={point} className="inline-flex items-center gap-1.5">
                                <span
                                    aria-hidden="true"
                                    className="font-bold text-[#84cc16]"
                                >
                                    ✓
                                </span>
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right Full Image */}
                <div className="flex justify-center lg:col-span-7 lg:justify-end">
                    <img
                        src={heroDiagram}
                        alt="One master creative multiplied across formats, languages, markets, and channels"
                        className="h-auto w-full max-w-[720px] object-contain"
                    />
                </div>
            </div>
        </section>
    );
}