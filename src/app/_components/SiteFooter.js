import Link from "next/link";
import { mapUrl, navLinks } from "./cafeData";

export default function SiteFooter() {
  return (
    <footer className="bg-[#4a112d] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.25fr_0.7fr_0.85fr_0.9fr]">
        <div>
          <p className="text-xl font-black tracking-[0.22em]">THE FLAMINGO</p>
          <p className="mt-5 max-w-md leading-7 text-white/70">
            The Flamingo is a pink-themed rooftop cafe and restaurant in
            Ratanada, Jodhpur for coffee dates, family dinners, mocktails,
            desserts, global cafe plates, and small celebrations.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {["Rooftop Cafe", "Family Dining", "Mocktails", "Events"].map((item) => (
              <span key={item} className="rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-white/70">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#ffb5cf]">
            Quick Links
          </p>
          <div className="mt-5 grid gap-3 text-sm text-white/70">
            {navLinks.map(([label, href]) => (
              <Link key={href} href={href} className="transition hover:text-white">
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#ffb5cf]">
            Cafe Info
          </p>
          <div className="mt-5 grid gap-3 text-sm leading-6 text-white/70">
            <span>Coffee, mocktails, desserts</span>
            <span>Lunch and dinner seating</span>
            <span>Birthdays and small events</span>
            <span>Open daily: 11:30 AM - 11:30 PM</span>
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#ffb5cf]">
            Contact
          </p>
          <p className="mt-5 leading-7 text-white/70">
            G K Tower, Gaurav Path, Ratanada, Jodhpur
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <a href="tel:+917877573264" className="text-sm font-semibold hover:text-[#ffb5cf]">
              +91 78775 73264
            </a>
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold hover:text-[#ffb5cf]"
            >
              Open directions
            </a>
            <Link href="/reserve" className="text-sm font-semibold hover:text-[#ffb5cf]">
              Reserve a table
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-sm text-white/50">
        The Flamingo Jodhpur - rooftop cafe, dining, reservations, and celebrations.
      </div>
    </footer>
  );
}
