import React from "react";
import mplyLogo from "/logo.png";

export default function Navbar({ onOpenModal }) {
    return (
        <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6">
                {/* Left Logo Image (scales smoothly with navbar height) */}
                <a
                    href="#"
                    aria-label="MPLY Home"
                    className="flex h-full shrink-0 items-center py-2"
                >
                    <img
                        src={mplyLogo}
                        alt="MPLY — Create once. Multiply everywhere."
                        className="h-8 w-auto max-w-[140px] object-contain sm:h-10 sm:max-w-[175px] md:h-11 md:max-w-[200px]"
                    />
                </a>

                {/* Right Nav Links + CTA */}
                <div className="flex items-center gap-5 md:gap-8">
                    <nav className="hidden items-center gap-7 text-xs font-medium text-slate-700 md:flex lg:text-sm">
                        <a href="#how-it-works" className="transition hover:text-slate-950">
                            How it works
                        </a>
                        <a href="#capabilities" className="transition hover:text-slate-950">
                            Possibilities
                        </a>
                        <a href="#why-mply" className="transition hover:text-slate-950">
                            Why MPLY
                        </a>
                    </nav>

                    <button
                        type="button"
                        onClick={onOpenModal}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#080f20] px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 sm:px-5 sm:py-2.5"
                    >
                        <span>Start a pilot</span>
                        <span aria-hidden="true">→</span>
                    </button>
                </div>
            </div>
        </header>
    );
}