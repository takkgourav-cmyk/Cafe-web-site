"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CafeTextSection from "./CafeTextSection";
import CafeVideoSection from "./CafeVideoSection";
import SiteFooter from "./SiteFooter";
import { navLinks } from "./cafeData";

const slides = [
  {
    title: "The Flamingo",
    subtitle: "Rooftop cafe, soft lights, and pink evening energy in Jodhpur.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&fm=jpg&q=85&w=2200",
  },
  {
    title: "Cafe Corners",
    subtitle: "Warm tables for coffee dates, family dinners, and celebrations.",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&fm=jpg&q=85&w=2200",
  },
  {
    title: "Evening Tables",
    subtitle: "Reserve a relaxed rooftop table with mocktails and comfort food.",
    image:
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&fm=jpg&q=85&w=2200",
  },
  {
    title: "Coffee Time",
    subtitle: "Fresh coffee, desserts, and calm cafe seating.",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&fm=jpg&q=85&w=2200",
  },
];

const cafeDesigns = [
  ["Coffee Bar", "coffee", "/menu"],
  ["Rooftop", "rooftop", "/about"],
  ["Mocktails", "mocktail", "/menu"],
  ["Desserts", "dessert", "/menu"],
  ["Dining", "dining", "/reserve"],
  ["Events", "events", "/events"],
  ["Pizza", "pizza", "/menu"],
  ["Breakfast", "breakfast", "/menu"],
  ["Family Table", "family", "/reserve"],
  ["Live Music", "music", "/events"],
  ["Takeaway", "takeaway", "/contact"],
  ["Private Party", "party", "/events"],
];

const menuCards = [
  ["Pink City Pasta", "Creamy sauce, herbs, garlic bread, and cafe comfort", "Rs. 395"],
  ["Flamingo Platter", "Shareable starters, dips, fries, and signature bites", "Rs. 545"],
  ["Rooftop Mojito", "Mint, lime, crushed ice, soda, and a bright finish", "Rs. 195"],
  ["Brownie Sundae", "Warm brownie, ice cream, chocolate sauce, and crunch", "Rs. 285"],
];

const gallery = [
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&fm=jpg&q=85&w=1400",
  "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&fm=jpg&q=85&w=1200",
  "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&fm=jpg&q=85&w=1200",
];

const bannerImage =
  "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&fm=jpg&q=85&w=900";

function PinkButton({ href, children, variant = "solid" }) {
  const className =
    variant === "outline"
      ? "inline-flex justify-center rounded-full border border-[#c0265e]/30 bg-white/70 px-6 py-4 text-sm font-bold text-[#8a123e] transition hover:bg-[#ffe2ee]"
      : "inline-flex justify-center rounded-full bg-[#a40f49] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#a40f49]/25 transition hover:bg-[#7f0b38]";

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function CafeIcon({ type }) {
  const iconProps = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.8,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className="h-16 w-16">
      {type === "coffee" && (
        <>
          <path {...iconProps} d="M18 24h26v12a12 12 0 0 1-12 12h-2a12 12 0 0 1-12-12V24Z" />
          <path {...iconProps} d="M44 28h5a6 6 0 0 1 0 12h-5" />
          <path {...iconProps} d="M23 16c0-3 3-3 3-6M32 16c0-3 3-3 3-6M41 16c0-3 3-3 3-6" />
          <path {...iconProps} d="M16 52h32" />
        </>
      )}
      {type === "rooftop" && (
        <>
          <path {...iconProps} d="M10 35h44M14 35l18-18 18 18" />
          <path {...iconProps} d="M20 35v15M44 35v15M26 50V38h12v12" />
          <path {...iconProps} d="M14 50h36M32 17v-6M25 13h14" />
        </>
      )}
      {type === "mocktail" && (
        <>
          <path {...iconProps} d="M18 16h28L34 34v16h8M30 50h-8" />
          <path {...iconProps} d="M22 22h20M34 34l12-20" />
          <path {...iconProps} d="M45 14a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z" />
        </>
      )}
      {type === "dessert" && (
        <>
          <path {...iconProps} d="M17 31h30l-4 20H21l-4-20Z" />
          <path {...iconProps} d="M20 31c0-8 5-14 12-14s12 6 12 14" />
          <path {...iconProps} d="M27 17c0-4 2-6 5-6s5 2 5 6M24 38h16" />
        </>
      )}
      {type === "dining" && (
        <>
          <path {...iconProps} d="M17 12v40M12 12v14a5 5 0 0 0 10 0V12M32 13v39" />
          <path {...iconProps} d="M42 13c6 4 10 12 10 21H42V13Z" />
          <path {...iconProps} d="M42 34v18" />
        </>
      )}
      {type === "events" && (
        <>
          <path {...iconProps} d="M16 24h32v28H16V24Z" />
          <path {...iconProps} d="M16 32h32M24 24v28M40 24v28" />
          <path {...iconProps} d="M24 24c-5-5-2-10 3-9 4 1 5 5 5 9" />
          <path {...iconProps} d="M40 24c5-5 2-10-3-9-4 1-5 5-5 9" />
        </>
      )}
      {type === "pizza" && (
        <>
          <path {...iconProps} d="M14 48 50 14l-8 42-12-10-16 2Z" />
          <path {...iconProps} d="M25 38a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM35 30a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM39 44a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
          <path {...iconProps} d="M18 48c8-9 18-19 32-34" />
        </>
      )}
      {type === "breakfast" && (
        <>
          <path {...iconProps} d="M14 40h26v2a10 10 0 0 1-10 10h-6a10 10 0 0 1-10-10v-2Z" />
          <path {...iconProps} d="M40 42h5a5 5 0 0 1 0 10h-8" />
          <path {...iconProps} d="M18 28h24M21 22h18M25 16h10" />
          <path {...iconProps} d="M16 54h30" />
        </>
      )}
      {type === "family" && (
        <>
          <path {...iconProps} d="M12 36h40M18 36v16M46 36v16M24 36v16M40 36v16" />
          <path {...iconProps} d="M20 22a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM44 22a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
          <path {...iconProps} d="M15 32c1-5 4-8 9-8M49 32c-1-5-4-8-9-8" />
          <path {...iconProps} d="M32 28a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM25 34c1-4 4-6 7-6s6 2 7 6" />
        </>
      )}
      {type === "music" && (
        <>
          <path {...iconProps} d="M24 43V15l24-5v28" />
          <path {...iconProps} d="M24 43a7 7 0 1 1-7-7h7M48 38a7 7 0 1 1-7-7h7" />
          <path {...iconProps} d="M24 23l24-5" />
        </>
      )}
      {type === "takeaway" && (
        <>
          <path {...iconProps} d="M18 23h28l-3 31H21L18 23Z" />
          <path {...iconProps} d="M24 23c0-6 3-10 8-10s8 4 8 10" />
          <path {...iconProps} d="M25 32h14M26 40h12" />
          <path {...iconProps} d="M46 23l4-7H14l4 7" />
        </>
      )}
      {type === "party" && (
        <>
          <path {...iconProps} d="M18 52 30 14l16 32-28 6Z" />
          <path {...iconProps} d="M24 34 38 30M21 44l22-5" />
          <path {...iconProps} d="M43 14h.1M50 24h.1M14 20h.1M48 48h.1" />
          <path {...iconProps} d="M42 18c4-4 8-4 10 0M13 31c4-2 7-1 9 2" />
        </>
      )}
    </svg>
  );
}

export default function CafeLanding() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 3200);

    return () => clearInterval(timer);
  }, [isPaused]);

  const showPreviousSlide = () => {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNextSlide = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  return (
    <main className="min-h-screen bg-[#fff1f6] text-[#32111f]">
      <header className="sticky top-0 z-50 border-b border-[#f5b7cd] bg-[#fff1f6]/92 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="text-lg font-black tracking-[0.22em] text-[#8a123e]">
            THE FLAMINGO
          </Link>
          <nav className="order-3 flex w-full gap-5 overflow-x-auto text-sm font-bold text-[#6f2444] md:order-none md:w-auto">
            {navLinks.map(([label, href]) => (
              <Link key={href} href={href} className="whitespace-nowrap hover:text-[#a40f49]">
                {label}
              </Link>
            ))}
          </nav>
          <a
            href="tel:+917877573264"
            className="rounded-full bg-[#a40f49] px-5 py-3 text-sm font-bold text-white"
          >
            Call Now
          </a>
        </div>
      </header>

      <section className="px-4 pt-5 sm:px-[8%]">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,2.92fr)_minmax(220px,1fr)] lg:gap-9">
          <div
            className="group relative aspect-[2/1] w-full overflow-hidden rounded-[15px] bg-[#46162d]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {slides.map((slide, index) => (
              <div
                key={slide.title}
                className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
                  active === index ? "opacity-100" : "opacity-0"
                }`}
                style={{ backgroundImage: `url(${slide.image})` }}
              />
            ))}

            <button
              type="button"
              aria-label="Previous slide"
              onClick={showPreviousSlide}
              className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 transition hover:bg-black/70 group-hover:opacity-100"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
                <path
                  d="M15 18 9 12l6-6"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={showNextSlide}
              className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 transition hover:bg-black/70 group-hover:opacity-100"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
                <path
                  d="m9 18 6-6-6-6"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                />
              </svg>
            </button>

            <div className="absolute bottom-4 right-4 z-20 flex gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  aria-label={`Show ${slide.title}`}
                  onClick={() => setActive(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    active === index ? "w-9 bg-white" : "w-2.5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>

          <div
            className="min-h-[260px] overflow-hidden rounded-[15px] bg-cover bg-center lg:min-h-0"
            style={{ backgroundImage: `url(${bannerImage})` }}
          >
            <div className="h-full min-h-[260px] lg:min-h-full" />
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-[8%]">
        <h2 className="border-b border-black/10 pb-4 text-center text-[25px] font-semibold uppercase leading-[50px] text-black underline decoration-[#a40f49] decoration-2 underline-offset-[17px] sm:text-[25px]">
          Cafe Design
        </h2>
        <div className="mt-8 grid grid-cols-3 gap-x-4 gap-y-8 lg:grid-cols-6 lg:gap-6">
          {cafeDesigns.map(([title, icon, href]) => (
            <Link
              key={title}
              href={href}
              className="group flex flex-col items-center text-center text-black transition hover:text-[#a40f49]"
            >
              <span className="flex h-[72px] w-[72px] items-center justify-center text-[#1f1116] transition group-hover:text-[#a40f49]">
                <CafeIcon type={icon} />
              </span>
              <span className="mt-3 text-sm font-light sm:text-[15px]">{title}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-4 py-14 sm:px-[8%]">
        <div className="rounded-[18px] bg-[#efb4cf] px-5 py-12 text-center text-[#32111f] sm:px-8 lg:px-12">
          <div className="mx-auto max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#a40f49]">
              Signature Menu
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
              The Flamingo favorites.
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-8 text-[#704057]">
              Coffee, comfort food, mocktails, and dessert picks for relaxed
              rooftop cafe plans.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {menuCards.map(([title, text, price]) => (
              <article
                key={title}
                className="flex min-h-[230px] flex-col rounded-[15px] border border-white/70 bg-[#fff8fb] p-6 text-left shadow-sm shadow-[#9b1248]/10 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#9b1248]/15"
              >
                <div className="mb-5 flex items-center justify-between gap-4">
                  <span className="h-10 w-10 rounded-full bg-[#ffd4e3]" />
                  <p className="rounded-full bg-[#a40f49] px-4 py-2 text-sm font-black text-white">
                    {price}
                  </p>
                </div>
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[#704057]">{text}</p>
                <Link
                  href="/menu"
                  className="mt-5 text-sm font-black text-[#a40f49] underline decoration-[#a40f49]/30 underline-offset-4"
                >
                  View menu
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-16 sm:px-8 lg:grid-cols-3">
        {gallery.map((image, index) => (
          <div
            key={image}
            className={`min-h-[360px] rounded-[28px] bg-cover bg-center ${
              index === 0 ? "lg:col-span-2" : ""
            }`}
            style={{ backgroundImage: `url(${image})` }}
          >
            <div className="flex h-full min-h-[360px] items-end rounded-[28px] bg-gradient-to-t from-[#4a112d]/80 to-transparent p-7 text-white">
              <p className="text-2xl font-black">
                {["Interior mood", "Coffee corner", "Night seating"][index]}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="rounded-[28px] bg-[#ffd4e3] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#a40f49]">
              Reserve
            </p>
            <h2 className="mt-4 max-w-2xl text-4xl font-black sm:text-5xl">
              Plan coffee, dinner, birthdays, and rooftop evenings.
            </h2>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0">
            <PinkButton href="/reserve">Book a Table</PinkButton>
            <PinkButton href="/contact" variant="outline">
              Contact Cafe
            </PinkButton>
          </div>
        </div>
      </section>

      <CafeVideoSection />
      <CafeTextSection />
      <SiteFooter />
    </main>
  );
}
