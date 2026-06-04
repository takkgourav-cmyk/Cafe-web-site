import { ambienceImages, mapUrl } from "./cafeData";
import SiteHeader from "./SiteHeader";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-[94vh] overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${ambienceImages.home})` }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,21,18,0.9),rgba(19,31,27,0.58),rgba(16,24,21,0.18))]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#f4eee3] to-transparent" />
      <SiteHeader />

      <div
        id="home"
        className="relative z-10 mx-auto flex min-h-[calc(92vh-88px)] w-full max-w-7xl items-center px-5 pb-14 sm:px-8"
      >
        <div className="max-w-3xl pt-16 text-white">
          <p className="mb-5 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
            Premium cafe ambience in Ratanada, Jodhpur
          </p>
          <h1 className="text-5xl font-semibold leading-[1.02] sm:text-7xl lg:text-8xl">
            The Flamingo
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">
            A warmer, cleaner rooftop cafe website with ambient interiors,
            reservation-first navigation, polished pages, and a calm modern look.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-bold text-[#32111f] transition hover:bg-[#ffd4e3]"
            >
              Open Google Map
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/12"
            >
              Explore Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
