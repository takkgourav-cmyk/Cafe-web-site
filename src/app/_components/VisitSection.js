import { ambienceImages, mapUrl } from "./cafeData";

export default function VisitSection() {
  return (
    <section
      id="visit"
      className="bg-cover bg-center"
      style={{
          backgroundImage: `linear-gradient(rgba(255,241,246,0.9),rgba(255,241,246,0.9)),url(${ambienceImages.night})`,
      }}
    >
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#a40f49]">
          Visit
        </p>
        <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Find The Flamingo on the 4th floor of G K Tower.
        </h2>
        <div className="mt-8 space-y-5 text-lg leading-8 text-[#704057]">
          <p>
            Plot No. 4, G K Tower, Gaurav Path, Ratanada Circle, Jodhpur,
            Rajasthan 342002.
          </p>
          <p>
            Best fit for lunch, dinner, rooftop evenings, family gatherings,
            and table reservations.
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex justify-center rounded-full bg-[#a40f49] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#7f0b38]"
          >
            Directions
          </a>
          <a
            href="tel:+917877573264"
            className="inline-flex justify-center rounded-full border border-[#f1a9c5] px-6 py-4 text-sm font-bold text-[#32111f] transition hover:bg-white"
          >
            +91 78775 73264
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-[#f1a9c5] bg-white shadow-sm">
        <iframe
          title="The Flamingo Jodhpur map"
          src="https://www.google.com/maps?q=The%20Flamingo%20G%20K%20Tower%20Ratanada%20Jodhpur&output=embed"
          className="h-[460px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
    </section>
  );
}
