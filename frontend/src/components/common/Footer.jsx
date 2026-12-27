import React from "react";
import {
    FaFacebookF,
    FaInstagram,
    FaXTwitter,
    FaYoutube,
    FaWhatsapp,
    FaLinkedinIn,
} from "react-icons/fa6";
import mplyLogoWhite from "/logo-white.png";
const socialLinks = [
    {
        name: "Facebook",
        href: "https://facebook.com",
        Icon: FaFacebookF,
        iconClass: "text-[#1877f2]",
    },
    {
        name: "Instagram",
        href: "https://instagram.com",
        Icon: FaInstagram,
        iconClass: "text-[#e1306c]",
    },
    {
        name: "X",
        href: "https://x.com",
        Icon: FaXTwitter,
        iconClass: "text-[#081022]",
    },
    {
        name: "YouTube",
        href: "https://youtube.com",
        Icon: FaYoutube,
        iconClass: "text-[#ff0000]",
    },
    {
        name: "WhatsApp",
        href: "https://whatsapp.com",
        Icon: FaWhatsapp,
        iconClass: "text-[#25d366]",
    },
    {
        name: "LinkedIn",
        href: "https://linkedin.com",
        Icon: FaLinkedinIn,
        iconClass: "text-[#0a66c2]",
    },
];

export default function Footer() {
    return (
        <footer className="bg-[#030b1a] pt-16 pb-10 text-slate-400 sm:pt-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                {/* Top Columns */}
                <div className="grid grid-cols-1 gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
                    {/* Left Brand Column */}
                    <div className="lg:col-span-6">
                        <a
                            href="#"
                            aria-label="MPLY Home"
                            className="inline-flex items-center"
                        >
                            <img
                                src={mplyLogoWhite}
                                alt="MPLY logo"
                                className="h-8 w-auto object-contain sm:h-9"
                            />
                        </a>
                        <p className="mt-4 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                            Create once. Multiply everywhere.
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                            A Human + AI adaptation solution by Infinity Advertising Network.
                        </p>
                    </div>

                    {/* Middle Navigation Column */}
                    <div className="lg:col-span-3">
                        <h3 className="text-xs font-bold tracking-wide text-white sm:text-sm">
                            MPLY
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px]">
                            <li>
                                <a
                                    href="#how-it-works"
                                    className="transition hover:text-white"
                                >
                                    How it works
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#capabilities"
                                    className="transition hover:text-white"
                                >
                                    Possibilities
                                </a>
                            </li>
                            <li>
                                <a href="#why-mply" className="transition hover:text-white">
                                    Why MPLY
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Right Connect Column */}
                    <div className="lg:col-span-3">
                        <h3 className="text-xs font-bold tracking-wide text-white sm:text-sm">
                            Connect
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px]">
                            <li>
                                <a
                                    href="mailto:hello@infinityadvt.com"
                                    className="transition hover:text-white"
                                >
                                    hello@infinityadvt.com
                                </a>
                            </li>
                            <li>
                                <span className="text-slate-400">Infinity Advertising</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Divider & Legal Row */}
                <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 text-[11px] text-slate-400 sm:text-xs md:flex-row">
                    <p className="text-center md:text-left">
                        © 2025 Infinity Advertising Network. All rights reserved.
                    </p>

                    {/* Social Icons using react-icons */}
                    <div className="flex items-center gap-2.5">
                        {socialLinks.map(({ name, href, Icon, iconClass }) => (
                            <a
                                key={name}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={name}
                                className="flex h-7 w-7 items-center justify-center rounded-full bg-white transition hover:scale-105"
                            >
                                <Icon className={`h-3.5 w-3.5 ${iconClass}`} />
                            </a>
                        ))}
                    </div>

                    <p className="text-center md:text-right">
                        Purpose-led. Creativity-driven. Growth ensured.
                    </p>
                </div>
            </div>
        </footer>
    );
}