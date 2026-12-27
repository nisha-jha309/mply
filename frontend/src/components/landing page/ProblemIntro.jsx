import React from "react";

const pillars = [
    {
        number: "01",
        title: "40+ sizes",
        description:
            "Every platform, placement and screen asks for a different format.",
    },
    {
        number: "02",
        title: "20+ languages",
        description:
            "Regional relevance demands accurate, culturally sensitive localisation.",
    },
    {
        number: "03",
        title: "Dealer versions",
        description:
            "Offers, prices, addresses and disclaimers change market by market.",
    },
    {
        number: "04",
        title: "Zero room for error",
        description:
            "One missed logo, typo or legal line can hold up an entire release.",
    },
];

export default function ProblemIntro() {
    return (
        <section
            aria-labelledby="problem-intro-heading"
            className="bg-white py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                {/* Centered Header */}
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563eb] sm:text-xs">
                        The multiplication problem
                    </p>
                    <h2
                        id="problem-intro-heading"
                        className="mt-3 text-3xl font-extrabold tracking-tight text-[#081022] sm:text-4xl lg:text-[44px] lg:leading-[1.12]"
                    >
                        The big idea is only the beginning.
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                        Campaigns don&apos;t slow down after approval. They explode into
                        hundreds of production tasks—each one urgent, repetitive and
                        vulnerable to error.
                    </p>
                </div>

                {/* 4 Pillar Cards */}
                <div className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                    {pillars.map((pillar) => (
                        <article
                            key={pillar.number}
                            className="flex min-h-[210px] flex-col rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                        >
                            <span className="text-xs font-bold tracking-wider text-[#2563eb]">
                                {pillar.number}
                            </span>
                            <h3 className="mt-6 text-lg font-bold tracking-tight text-[#0f172a]">
                                {pillar.title}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-slate-500">
                                {pillar.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}