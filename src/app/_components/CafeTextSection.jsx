export default function CafeTextSection() {
  return (
    <section className="bg-[#fff8fb] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-black uppercase tracking-[0.24em] text-[#a40f49]">
          The Flamingo Cafe
        </p>
        <h2 className="mt-4 text-4xl font-black leading-tight text-[#32111f] sm:text-5xl">
          Explore a premium rooftop cafe and dining experience in Jodhpur.
        </h2>
        <div className="mt-7 space-y-5 text-base leading-8 text-[#704057] sm:text-lg">
          <p>
            Welcome to The Flamingo, a warm pink-themed cafe and rooftop restaurant
            in Ratanada, Jodhpur. The cafe is designed for guests who want a
            relaxed place for coffee dates, family dinners, birthdays, mocktails,
            desserts, and late-evening conversations with a polished ambience.
          </p>
          <p>
            Our cafe brings together comfortable seating, soft lighting, rooftop
            mood, global cafe plates, North Indian favorites, refreshing drinks,
            and desserts in one easy dining destination. Whether you are planning
            a quick coffee break, a casual lunch, a dinner with friends, or a
            celebration table, The Flamingo gives you a stylish and welcoming
            place to sit, eat, and enjoy.
          </p>
          <h3 className="pt-4 text-2xl font-black text-[#5d1435]">
            Cafe comfort, rooftop ambience, and quality service.
          </h3>
          <p>
            The Flamingo focuses on a complete hospitality experience: good food,
            pleasant interiors, outdoor-style rooftop energy, quick reservation
            access, and clear contact details. Guests can explore menu highlights,
            browse the ambience gallery, plan private moments, and reserve tables
            directly from the website.
          </p>
          <div className="grid gap-4 pt-4 md:grid-cols-2">
            {[
              [
                "Coffee, Mocktails & Desserts",
                "Enjoy cold coffee, mojitos, brownies, sundaes, and cafe-style treats for relaxed visits.",
              ],
              [
                "Lunch, Dinner & Family Tables",
                "Plan North Indian meals, cafe plates, shared starters, and comfortable group seating.",
              ],
              [
                "Birthdays & Small Events",
                "Reserve tables for birthdays, date nights, family gatherings, and rooftop celebrations.",
              ],
              [
                "Easy Location & Booking",
                "Find us at G K Tower, Ratanada, Jodhpur and call directly for faster confirmation.",
              ],
            ].map(([title, text]) => (
              <article key={title} className="rounded-[22px] border border-[#f1a9c5] bg-white p-6">
                <h4 className="text-xl font-black text-[#711336]">{title}</h4>
                <p className="mt-3 leading-7 text-[#704057]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
