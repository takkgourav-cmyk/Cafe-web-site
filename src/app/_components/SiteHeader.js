"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mapUrl, navLinks } from "./cafeData";

export default function SiteHeader({ variant = "dark" }) {
  const pathname = usePathname();
  const isLight = variant === "light";
  const brandColor = isLight ? "text-[#8a123e]" : "text-white";
  const linkColor = isLight ? "text-[#6f2444] hover:text-[#32111f]" : "text-white/85 hover:text-white";

  return (
    <header
      className={`relative z-10 w-full ${isLight ? "border-b border-[#f1a9c5] bg-[#fff1f6]/95" : ""}`}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link href="/" className={`text-lg font-semibold tracking-[0.18em] ${brandColor}`}>
          THE FLAMINGO
        </Link>
        <nav className={`order-3 flex w-full items-center gap-5 overflow-x-auto text-sm font-medium md:order-none md:w-auto md:gap-6 ${linkColor}`}>
          {navLinks.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={`transition ${pathname === href ? "text-[#a40f49]" : ""}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <a
          href="tel:+917877573264"
          className="rounded-full bg-[#a40f49] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#a40f49]/20 transition hover:bg-[#7f0b38]"
        >
          Call Now
        </a>
        <a href={mapUrl} className="sr-only">
          Open The Flamingo on Google Maps
        </a>
      </div>
    </header>
  );
}
