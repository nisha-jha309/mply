import React from "react";

const steps = [
    {
        number: "01",
        title: "Upload",
        description:
            "Share the approved master, brand guidelines and production brief.",
    },
    {
        number: "02",
        title: "Map",
        description:
            "We map formats, languages, markets, offers and mandatory elements.",
    },
    {
        number: "03",
        title: "Multiply",
        description:
            "AI accelerates adaptation while experienced creators protect the idea.",
    },
    {
        number: "04",
        title: "Approve",
        description:
            "Every asset passes human QC before delivery in ready-to-release files.",
    },
];

export default function ProductionFlow() {
    return (
        <section
            id="how-it-works"
            aria-labelledby="production-flow-heading"
            className="bg-[#030b1a] py-20 text-white sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-2xl">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#76d921] sm:text-xs">
                        How MPLY works
                    </p>
                    <h2
                        id="production-flow-heading"
                        className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.12]"
                    >
                        One intelligent production
                        <br />
                        flow. From master to market.
                    </h2>
                </div>

                {/* Connected 4-Step Flow Container with Exact Linings */}
                <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#1f2e47] bg-[#081326] sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => {
                        const isLast = index === steps.length - 1;
                        const isFirstRowTablet = index < 2;
                        const isLeftColTablet = index % 2 === 0;

                        return (
                            <article
                                key={step.number}
                                className={[
                                    "flex min-h-[240px] flex-col p-6 sm:p-7 lg:p-8 border-[#1f2e47]",
                                    // Mobile: horizontal line between stacked cards
                                    !isLast ? "border-b" : "",
                                    // Tablet (2x2): vertical line on left column, horizontal line on top row only
                                    isLeftColTablet ? "sm:border-r" : "sm:border-r-0",
                                    isFirstRowTablet ? "sm:border-b" : "sm:border-b-0",
                                    // Desktop (4x1): no bottom lines, vertical line on right of 01, 02, 03 only
                                    "lg:border-b-0",
                                    !isLast ? "lg:border-r" : "lg:border-r-0",
                                ].join(" ")}
                            >
                                <span className="text-xl font-medium tracking-tight text-[#76d921]">
                                    {step.number}
                                </span>
                                <h3 className="mt-12 text-lg font-bold tracking-tight text-white sm:mt-14">
                                    {step.title}
                                </h3>
                                <p className="mt-3 text-xs leading-relaxed text-[#7e8ca4] sm:text-[13px]">
                                    {step.description}
                                </p>
                            </article>
                        );
                    })}
                </div>

                {/* Bottom Split Summary */}
                <div className="mt-8 flex flex-col justify-between gap-4 sm:mt-10 md:flex-row md:items-start md:gap-8">
                    <p className="text-sm font-semibold leading-snug text-white sm:text-base">
                        Your creative team creates.
                        <br />
                        MPLY handles the heavy lifting.
                    </p>
                    <p className="max-w-md text-xs leading-relaxed text-[#7e8ca4] sm:text-[13px]">
                        Less resizing. Less repetition. Fewer corrections. More time for
                        ideas that move the brand forward.
                    </p>
                </div>
            </div>
        </section>
    );
}