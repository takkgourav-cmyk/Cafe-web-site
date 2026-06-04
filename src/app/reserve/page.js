import PageHero from "../_components/PageHero";
import PageShell from "../_components/PageShell";
import { ambienceImages } from "../_components/cafeData";

export const metadata = {
  title: "Reserve a Table | The Flamingo Jodhpur",
  description: "Reserve a table at The Flamingo Jodhpur for lunch, dinner, rooftop seating, and celebrations.",
};

export default function ReservePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Reserve"
        title="Book your rooftop table."
        description="Use this reservation page for dinner plans, birthdays, family tables, and date-night seating."
        image={ambienceImages.reserve}
      />
      <section
        className="bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(255,241,246,0.91),rgba(255,241,246,0.91)),url(${ambienceImages.counter})`,
        }}
      >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#a40f49]">
            Table booking
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight">
            Quick reservation details.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#704057]">
            For instant confirmation, call the restaurant directly. This form is
            designed as the website reservation interface and can be connected to
            an API later.
          </p>
          <a
            href="tel:+917877573264"
            className="mt-8 inline-flex rounded-full bg-[#a40f49] px-6 py-4 text-sm font-bold text-white"
          >
            Call +91 78775 73264
          </a>
        </div>
        <form className="rounded-lg border border-[#f1a9c5] bg-white p-7 shadow-sm">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">
              Name
              <input className="rounded-md border border-[#f1a9c5] px-4 py-3 outline-none focus:border-[#a40f49]" placeholder="Your name" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Phone
              <input className="rounded-md border border-[#f1a9c5] px-4 py-3 outline-none focus:border-[#a40f49]" placeholder="+91" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Date
              <input type="date" className="rounded-md border border-[#f1a9c5] px-4 py-3 outline-none focus:border-[#a40f49]" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Time
              <input type="time" className="rounded-md border border-[#f1a9c5] px-4 py-3 outline-none focus:border-[#a40f49]" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Guests
              <input type="number" min="1" className="rounded-md border border-[#f1a9c5] px-4 py-3 outline-none focus:border-[#a40f49]" placeholder="2" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Occasion
              <select className="rounded-md border border-[#f1a9c5] px-4 py-3 outline-none focus:border-[#a40f49]">
                <option>Dinner</option>
                <option>Birthday</option>
                <option>Family gathering</option>
                <option>Date night</option>
              </select>
            </label>
          </div>
          <label className="mt-5 grid gap-2 text-sm font-semibold">
            Notes
            <textarea className="min-h-32 rounded-md border border-[#f1a9c5] px-4 py-3 outline-none focus:border-[#a40f49]" placeholder="Rooftop seating, cake, decoration, or other requests" />
          </label>
          <button className="mt-6 w-full rounded-full bg-[#a40f49] px-6 py-4 text-sm font-bold text-white">
            Send Reservation Request
          </button>
        </form>
      </div>
      </section>
    </PageShell>
  );
}
