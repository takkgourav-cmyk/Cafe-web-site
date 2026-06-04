import PageHero from "../_components/PageHero";
import PageShell from "../_components/PageShell";
import { ambienceGallery, ambienceImages } from "../_components/cafeData";

export const metadata = {
  title: "Gallery | The Flamingo Jodhpur",
  description: "Cafe ambience, seating, evening lights, and rooftop visuals from The Flamingo Jodhpur.",
};

export default function GalleryPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Gallery"
        title="Ambience, seating, and evening corners."
        description="A cleaner gallery focused on cafe mood, warm interiors, greenery, and rooftop-style moments instead of food closeups."
        image={ambienceImages.gallery}
      />
      <section
        className="bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(255,241,246,0.9),rgba(255,241,246,0.9)),url(${ambienceImages.night})`,
        }}
      >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid auto-rows-[280px] gap-5 md:grid-cols-3">
          {ambienceGallery.map(([alt, src], index) => (
            <div
              key={`${alt}-${index}`}
              className={`overflow-hidden rounded-lg bg-cover bg-center shadow-sm ${index === 0 || index === 5 ? "md:col-span-2" : ""}`}
              style={{ backgroundImage: `url(${src})` }}
              aria-label={alt}
            >
              <div className="flex h-full items-end bg-gradient-to-t from-black/55 via-black/10 to-transparent p-6 text-white">
                <p className="text-lg font-semibold">{alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      </section>
    </PageShell>
  );
}
