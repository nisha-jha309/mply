import React from "react";
import jcbLogo from "../../assets/logos/jcb.webp";
import suryaLogo from "../../assets/logos/surya.webp";
import nissanLogo from "../../assets/logos/nisaan.webp";
import nokiaLogo from "../../assets/logos/nokia.webp";
import cocaColaLogo from "../../assets/logos/coca-cola.webp";
import tecnoLogo from "../../assets/logos/tecno.webp";

const brandLogos = [
    { name: "JCB", src: jcbLogo },
    { name: "SURYA", src: suryaLogo },
    { name: "Nissan", src: nissanLogo },
    { name: "Nokia", src: nokiaLogo },
    { name: "Coca-Cola", src: cocaColaLogo },
    { name: "TECNO", src: tecnoLogo },
];

export default function LogoBar() {
    return (
        <section
            aria-label="Trusted brands"
            className="border-y border-slate-100 bg-white py-5 sm:py-6"
        >
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-6 px-4 sm:px-6 md:flex-row md:gap-10 lg:gap-12">
                {/* Left Label */}
                <p className="shrink-0 text-center text-[11px] font-medium leading-snug text-slate-500 sm:text-xs md:text-left">
                    Built on 25+ years of
                    <br className="hidden md:inline" /> production experience
                </p>

                {/* Brand Logo Images */}
                <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 sm:gap-x-9 md:gap-x-10 lg:gap-x-12">
                    {brandLogos.map((brand) => (
                        <img
                            key={brand.name}
                            src={brand.src}
                            alt={`${brand.name} logo`}
                            className="h-5 w-auto max-w-[96px] object-contain sm:h-6 sm:max-w-[112px] md:h-7 md:max-w-[128px]"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}