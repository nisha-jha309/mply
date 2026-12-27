import React from "react";

export default function CtaBanner({ onOpenModal }) {
    return (
        <section
            aria-labelledby="cta-banner-heading"
            className="bg-white py-16 sm:py-20 lg:py-24"
        >
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-start justify-between gap-8 rounded-[24px] bg-gradient-to-br from-[#2544f5] via-[#4f3be8] to-[#0db59e] p-8 text-white shadow-[0_20px_50px_rgba(37,68,245,0.22)] sm:p-12 md:flex-row md:items-end lg:p-14">
                    {/* Left Copy */}
                    <div className="max-w-xl">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-100/90 sm:text-xs">
                            See MPLY at work
                        </p>
                        <h2
                            id="cta-banner-heading"
                            className="mt-3 text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[42px]"
                        >
                            Give us one master.
                            <br />
                            We&apos;ll show you the
                            <br />
                            multiplication.
                        </h2>
                        <p className="mt-4 max-w-md text-xs leading-relaxed text-blue-50/90 sm:text-[13px]">
                            Send one approved creative and a real adaptation brief. Experience
                            the output in 24 hour adaptation turnaround.
                        </p>
                    </div>

                    {/* Right Pill CTA Button */}
                    <button
                        type="button"
                        onClick={onOpenModal}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-6 py-3 text-xs font-bold text-[#081022] shadow-sm transition hover:bg-slate-50 sm:px-7 sm:py-3.5"
                    >
                        <span>Start your pilot</span>
                        <span aria-hidden="true">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
}