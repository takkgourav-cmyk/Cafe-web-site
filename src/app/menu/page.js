import Link from "next/link";
import PageHero from "../_components/PageHero";
import PageShell from "../_components/PageShell";
import { ambienceImages, menuSections } from "../_components/cafeData";

export const metadata = {
  title: "Menu | The Flamingo Jodhpur",
  description:
    "Explore The Flamingo Jodhpur menu with starters, North Indian mains, cafe plates, drinks, and desserts.",
};

export default function MenuPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Menu"
        title="North Indian warmth meets cafe comfort."
        description="A practical menu page with clear categories, prices, and reservation action for guests planning a visit."
        image={ambienceImages.menu}
      />
      <section
        className="bg-cover bg-fixed bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(255,241,246,0.92),rgba(255,241,246,0.92)),url(${ambienceImages.plants})`,
        }}
      >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-7 lg:grid-cols-2">
          {menuSections.map((section) => (
            <article key={section.title} className="rounded-lg border border-[#f1a9c5] bg-white p-7 shadow-sm">
              <h2 className="text-3xl font-semibold">{section.title}</h2>
              <div className="mt-7 divide-y divide-[#f1a9c5]">
                {section.items.map(([name, description, price]) => (
                  <div key={name} className="grid gap-3 py-5 sm:grid-cols-[1fr_auto]">
                    <div>
                      <h3 className="text-lg font-semibold">{name}</h3>
                      <p className="mt-2 leading-7 text-[#704057]">{description}</p>
                    </div>
                    <p className="font-bold text-[#a40f49]">{price}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-lg bg-[#5d1435] p-8 text-white sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#ffb5cf]">
              Planning dinner?
            </p>
            <h2 className="mt-3 text-3xl font-semibold">Reserve before you arrive.</h2>
          </div>
          <Link
            href="/reserve"
            className="mt-6 inline-flex rounded-full bg-[#a40f49] px-6 py-4 text-sm font-bold sm:mt-0"
          >
            Book a Table
          </Link>
        </div>
      </div>
      </section>
    </PageShell>
  );
}
