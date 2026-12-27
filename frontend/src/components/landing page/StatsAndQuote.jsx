import React from "react";
import mplyLogoWhite from "/logo-white.png"; // apni white MPLY logo image ka exact path yahan set karein

const stats = [
    {
        value: "25+",
        title: "Years in advertising",
        description:
            "Deep understanding of campaigns, brands and production realities.",
    },
    {
        value: "2L",
        title: "Adaptations Every Year",
        description:
            "Across automotive, earthmoving equipment, FMCD, FMCG and technology.",
    },
    {
        value: "360°",
        title: "Format capability",
        description:
            "From a tiny digital banner to a city-sized outdoor installation.",
    },
];

export default function StatsAndQuote() {
    return (
        <section
            aria-labelledby="stats-heading"
            className="bg-[#f4f7fb] py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-2xl">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563eb] sm:text-xs">
                        Experience behind the engine
                    </p>
                    <h2
                        id="stats-heading"
                        className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#081022] sm:text-4xl lg:text-[44px]"
                    >
                        Technology made powerful
                        <br />
                        by decades of doing the work.
                    </h2>
                </div>

                {/* 3 Metric Cards */}
                <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5">
                    {stats.map((stat) => (
                        <article
                            key={stat.value}
                            className="flex flex-col rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-7"
                        >
                            <p className="text-4xl font-extrabold tracking-tight text-[#2563eb] sm:text-[44px] sm:leading-none">
                                {stat.value}
                            </p>
                            <h3 className="mt-3 text-sm font-bold tracking-tight text-[#081022] sm:text-[15px]">
                                {stat.title}
                            </h3>
                            <p className="mt-2.5 text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                                {stat.description}
                            </p>
                        </article>
                    ))}
                </div>

                {/* Dark Quote Banner */}
                <div className="mt-5 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#030b1a] p-7 text-white sm:mt-6 sm:flex-row sm:items-center sm:p-10">
                    <div className="max-w-2xl">
                        <blockquote className="text-lg font-bold leading-snug tracking-tight text-white sm:text-xl lg:text-[22px]">
                            &ldquo;We built MPLY because great ideas deserve to travel
                            farther—not get trapped in production.&rdquo;
                        </blockquote>
                        <p className="mt-3 text-[11px] font-medium text-slate-400 sm:text-xs">
                            Ajay Adlakha · Founder, Infinity Advertising Network
                        </p>
                    </div>

                    <img
                        src={mplyLogoWhite}
                        alt="MPLY logo"
                        className="h-8 w-auto shrink-0 object-contain sm:h-9"
                    />
                </div>
            </div>
        </section>
    );
}