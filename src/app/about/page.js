import PageHero from "../_components/PageHero";
import PageShell from "../_components/PageShell";
import { ambienceImages, experiences } from "../_components/cafeData";

export const metadata = {
  title: "About The Flamingo | Jodhpur Rooftop Cafe",
  description:
    "About The Flamingo in Ratanada, Jodhpur, a rooftop cafe and restaurant for family dining, cafe plates, and celebrations.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title="A rooftop table for Jodhpur evenings."
        description="The Flamingo brings together relaxed cafe energy, generous Indian dining, global plates, and a celebratory rooftop setting in Ratanada."
        image={ambienceImages.about}
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#a40f49]">
            Our story
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
            Made for families, friends, dates, and unplanned cravings.
          </h2>
          <div className="mt-7 space-y-5 text-lg leading-8 text-[#704057]">
            <p>
              The Flamingo is designed as a comfortable Jodhpur rooftop where
              guests can move from coffee and quick bites to full dinners and
              celebration tables without changing the mood.
            </p>
            <p>
              The menu mixes North Indian comfort, cafe plates, pasta, pizza,
              mocktails, and shareable starters with warm hospitality.
            </p>
          </div>
        </div>
        <div
          className="min-h-[520px] overflow-hidden rounded-lg bg-cover bg-center shadow-sm"
          style={{ backgroundImage: `url(${ambienceImages.counter})` }}
          aria-label="Cafe ambience"
        >
          <div className="h-full min-h-[520px] bg-gradient-to-t from-black/45 to-transparent" />
        </div>
      </section>
      <section
        className="bg-cover bg-center py-16"
        style={{
          backgroundImage: `linear-gradient(rgba(255,241,246,0.92),rgba(255,241,246,0.92)),url(${ambienceImages.plants})`,
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((item) => (
              <div key={item} className="rounded-lg border border-[#f1a9c5] bg-white p-7">
                <p className="text-xl font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
