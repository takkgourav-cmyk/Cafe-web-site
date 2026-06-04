import Link from "next/link";
import PageHero from "../_components/PageHero";
import PageShell from "../_components/PageShell";
import { ambienceImages } from "../_components/cafeData";

export const metadata = {
  title: "Events | The Flamingo Jodhpur",
  description:
    "Plan birthdays, family dinners, rooftop evenings, and small celebrations at The Flamingo Jodhpur.",
};

const eventTypes = [
  ["Birthdays", "Warm seating, cake table coordination, and a relaxed rooftop mood."],
  ["Family Dinners", "Comfortable tables for groups who want a calm dining experience."],
  ["Date Nights", "Evening ambience, mocktails, and quieter corners for two."],
  ["Private Tables", "Advance reservation support for special requests and seating."],
];

export default function EventsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Events"
        title="Small celebrations with a rooftop mood."
        description="Create a more complete cafe website with a dedicated events page for birthdays, dinners, and reserved tables."
        image={ambienceImages.night}
      />
      <section
        className="bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(255,241,246,0.91),rgba(255,241,246,0.91)),url(${ambienceImages.counter})`,
        }}
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {eventTypes.map(([title, description]) => (
              <article key={title} className="rounded-lg border border-[#f1a9c5] bg-white/92 p-7 shadow-sm backdrop-blur">
                <h2 className="text-2xl font-semibold">{title}</h2>
                <p className="mt-4 leading-7 text-[#704057]">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 rounded-lg bg-[#5d1435] p-8 text-white sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#ffb5cf]">
                Plan ahead
              </p>
              <h2 className="mt-3 text-3xl font-semibold">Reserve your celebration table.</h2>
            </div>
            <Link
              href="/reserve"
              className="mt-6 inline-flex rounded-full bg-[#a40f49] px-6 py-4 text-sm font-bold sm:mt-0"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
