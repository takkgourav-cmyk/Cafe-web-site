import { ambienceImages, menuHighlights } from "./cafeData";

export default function MenuSection() {
  return (
    <section
      id="menu"
      className="bg-cover bg-fixed bg-center"
      style={{
          backgroundImage: `linear-gradient(rgba(255,241,246,0.92),rgba(255,241,246,0.92)),url(${ambienceImages.counter})`,
      }}
    >
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#a40f49]">
            Kitchen
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
            Built for long meals, celebrations, and cafe cravings.
          </h2>
        </div>
        <p className="text-lg leading-8 text-[#704057]">
          Inspired by Rajasthan&apos;s hospitality mood but styled as a modern rooftop
          dining experience, the site keeps the focus on food, booking, and location.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {menuHighlights.map((item) => (
          <article
            key={item.title}
            className="rounded-lg border border-[#f1a9c5] bg-white/92 p-7 shadow-sm backdrop-blur"
          >
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="mt-4 leading-7 text-[#704057]">{item.items}</p>
          </article>
        ))}
      </div>
    </div>
    </section>
  );
}
