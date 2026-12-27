import React from "react";
import humanAiImg from "../../assets/human-ai.webp"; // apni image ka exact path/name yahan set karein

const features = [
    {
        title: "Brand consistency",
        description:
            "Design systems, hierarchy and intent stay intact across every output.",
    },
    {
        title: "Production accuracy",
        description:
            "Copy, logos, offers, specifications and legal lines are checked before release.",
    },
    {
        title: "Built for complexity",
        description:
            "High-volume, multi-market campaigns become a controlled, visible workflow.",
    },
];

export default function HumanAiSection() {
    return (
        <section
            id="why-mply"
            aria-labelledby="why-mply-heading"
            className="bg-white py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
                {/* Left Visual Card */}
                <div className="flex justify-center lg:col-span-6 lg:justify-start">
                    <div className="relative w-full max-w-[400px] rounded-[28px] bg-gradient-to-br from-[#e2ecff] via-[#e9f5f3] to-[#d9f7e6] p-6 sm:p-7">
                        {/* Inner White Mockup Card */}
                        <div className="relative rounded-2xl bg-white p-5 shadow-[0_12px_32px_rgba(15,23,42,0.06)]">
                            {/* Top Skeleton Bar */}
                            <div className="mb-4 h-2 w-14 rounded-full bg-slate-200/90" />

                            {/* Image Container */}
                            <div className="relative overflow-hidden rounded-xl">
                                <img
                                    src={humanAiImg}
                                    alt="Human and AI collaborating together"
                                    className="aspect-[4/3] w-full object-cover"
                                />
                            </div>

                            {/* Bottom Skeleton Lines */}
                            <div className="mt-5 space-y-2.5">
                                <div className="h-2 w-full rounded-full bg-slate-200/80" />
                                <div className="h-2 w-11/12 rounded-full bg-slate-200/80" />
                                <div className="h-2 w-3/4 rounded-full bg-slate-200/80" />
                            </div>

                            {/* Floating "Human approved" Badge */}
                            <div className="absolute -right-4 top-10 inline-flex items-center gap-1.5 rounded-lg bg-[#081022] px-3.5 py-2 text-[11px] font-semibold text-white shadow-lg sm:-right-6">
                                <span aria-hidden="true" className="text-[#84cc16]">
                                    ✓
                                </span>
                                <span>Human approved</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Content */}
                <div className="lg:col-span-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563eb] sm:text-xs">
                        Why MPLY
                    </p>

                    <h2
                        id="why-mply-heading"
                        className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#081022] sm:text-4xl lg:text-[44px]"
                    >
                        AI gives you speed.
                        <br />
                        Humans protect your
                        <br />
                        brand.
                    </h2>

                    <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-500 sm:text-[15px]">
                        Automation alone cannot understand brand nuance, visual balance or
                        the cost of a wrong release. MPLY combines production intelligence
                        with experienced human judgement.
                    </p>

                    {/* Feature Checklist */}
                    <ul className="mt-8 space-y-5">
                        {features.map((item) => (
                            <li key={item.title} className="flex items-start gap-3.5">
                                <span
                                    aria-hidden="true"
                                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e6f9ec] text-xs font-bold text-[#16a34a]"
                                >
                                    ✓
                                </span>
                                <div>
                                    <h3 className="text-sm font-bold text-[#081022] sm:text-[15px]">
                                        {item.title}
                                    </h3>
                                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                                        {item.description}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}