import React from "react";
import digitalSocial from "../../assets/capabilities/digitalSocial.webp";
import printImg from "../../assets/capabilities/print.webp";
import outdoorImg from "../../assets/capabilities/outdoor.webp";
import posmRetailImg from "../../assets/capabilities/posm-retail.webp";
import languagesImg from "../../assets/capabilities/languages.webp";
import videoImg from "../../assets/capabilities/video.webp";

export default function Capabilities() {
    return (
        <section
            id="capabilities"
            aria-labelledby="capabilities-heading"
            className="bg-[#f4f7fb] py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                {/* Header Row */}
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563eb] sm:text-xs">
                            One master. Endless possibilities.
                        </p>
                        <h2
                            id="capabilities-heading"
                            className="mt-3 text-3xl font-extrabold tracking-tight text-[#081022] sm:text-4xl lg:text-[44px] lg:leading-[1.12]"
                        >
                            Everywhere your
                            <br />
                            campaign needs to be.
                        </h2>
                    </div>

                    <p className="max-w-xs text-xs leading-relaxed text-slate-500 sm:text-sm">
                        Digital, print, retail, outdoor, e-commerce and video—adapted
                        consistently for every audience and market.
                    </p>
                </div>

                {/* Exact Bento Grid with Locked Box Sizes & Image Anchors */}
                <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 lg:grid-cols-12 lg:grid-rows-[205px_205px_205px]">
                    {/* 1. Digital & Social (Rows 1-2, Left 6 cols) */}
                    <article className="relative h-[420px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#2b4cf2] via-[#3459ff] to-[#4f46e5] p-6 text-white sm:p-7 lg:col-span-6 lg:row-span-2 lg:h-full">
                        <div className="relative z-10 max-w-[300px]">
                            <h3 className="text-xl font-bold tracking-tight text-white">
                                Digital &amp; Social
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-blue-100 sm:text-sm">
                                Platform-ready formats, stories, banners, display ads and
                                performance assets.
                            </p>
                        </div>

                        <img
                            src={digitalSocial}
                            alt="Digital and social campaign formats across phone and social cards"
                            className="pointer-events-none absolute bottom-0 left-1/2 h-[275px] w-auto max-w-[92%] -translate-x-1/2 object-contain object-bottom sm:h-[310px]"
                        />
                    </article>

                    {/* 2. Print (Row 1, Col 7-9 / 3 cols) */}
                    <article className="relative h-[205px] overflow-hidden rounded-2xl bg-[#fbf1f4] p-5 sm:p-6 lg:col-span-3 lg:h-full">
                        <div className="relative z-10 max-w-[185px]">
                            <h3 className="text-base font-bold tracking-tight text-[#081022]">
                                Print
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                Newspapers, magazines and inserts.
                            </p>
                        </div>

                        <img
                            src={printImg}
                            alt="Print newspapers and magazines"
                            className="pointer-events-none absolute bottom-0 right-2 h-[108px] w-auto max-w-[85%] object-contain object-right-bottom"
                        />
                    </article>

                    {/* 3. Outdoor (Row 1, Col 10-12 / 3 cols) */}
                    <article className="relative h-[205px] overflow-hidden rounded-2xl bg-[#f3eefc] p-5 sm:p-6 lg:col-span-3 lg:h-full">
                        <div className="relative z-10 max-w-[185px]">
                            <h3 className="text-base font-bold tracking-tight text-[#081022]">
                                Outdoor
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                Hoardings, transit and ambient.
                            </p>
                        </div>

                        <img
                            src={outdoorImg}
                            alt="Outdoor billboard hoarding"
                            className="pointer-events-none absolute bottom-1 right-2 h-[104px] w-auto max-w-[88%] object-contain object-right-bottom"
                        />
                    </article>

                    {/* 4. POSM & Retail (Row 2, Col 7-12 / 6 cols) */}
                    <article className="relative h-[205px] overflow-hidden rounded-2xl bg-[#e6f9ec] p-5 sm:p-6 lg:col-span-6 lg:h-full">
                        <div className="relative z-10 max-w-[235px]">
                            <h3 className="text-base font-bold tracking-tight text-[#081022]">
                                POSM &amp; Retail
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                Standee, dangler, dealer boards, shelf strips, product displays
                                and in-store collateral.
                            </p>
                        </div>

                        <img
                            src={posmRetailImg}
                            alt="POSM standee, dangler, and retail display units"
                            className="pointer-events-none absolute bottom-2 right-4 h-[168px] w-auto max-w-[48%] object-contain object-right-bottom"
                        />
                    </article>

                    {/* 5. Languages* (Row 3, Col 1-6 / 6 cols) */}
                    <article className="relative h-[205px] overflow-hidden rounded-2xl bg-[#e8f1fc] p-5 sm:p-6 lg:col-span-6 lg:h-full">
                        <div className="relative z-10 max-w-[225px]">
                            <h3 className="text-base font-bold tracking-tight text-[#081022]">
                                Languages*
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                AI Translation, transcreation and regional versioning.
                            </p>
                        </div>

                        <img
                            src={languagesImg}
                            alt="Multi-language speech bubbles including Hello, Namaste, Bonjour, and regional scripts"
                            className="pointer-events-none absolute bottom-2 right-4 h-[156px] w-auto max-w-[45%] object-contain object-right-bottom"
                        />
                    </article>

                    {/* 6. Video* (Row 3, Col 7-9 / 3 cols — right 3 cols intentionally empty) */}
                    <article className="relative h-[205px] overflow-hidden rounded-2xl bg-[#fcf6eb] p-5 sm:p-6 lg:col-span-3 lg:h-full">
                        <div className="relative z-10 max-w-[195px]">
                            <h3 className="text-base font-bold tracking-tight text-[#081022]">
                                Video*
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                Cut-downs, aspect ratios, supers, end frames, AI micros dhama
                                and shoot based dhamas.
                            </p>
                        </div>

                        <img
                            src={videoImg}
                            alt="Video cut-downs across desktop, mobile, and tablet screens"
                            className="pointer-events-none absolute bottom-1.5 right-2.5 h-[78px] w-auto max-w-[82%] object-contain object-right-bottom"
                        />
                    </article>
                </div>
            </div>
        </section>
    );
}