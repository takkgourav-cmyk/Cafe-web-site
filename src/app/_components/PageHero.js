export default function PageHero({
  eyebrow,
  title,
  description,
  image,
}) {
  return (
    <section
      className="relative min-h-[430px] overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(74,17,45,0.9),rgba(124,18,65,0.64),rgba(255,181,207,0.18))]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#fff1f6] to-transparent" />
      <div className="relative z-10 mx-auto flex min-h-[420px] max-w-7xl items-center px-5 py-20 text-white sm:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#ffb5cf]">
            {eyebrow}
          </p>
          <h1 className="mt-5 text-5xl font-semibold leading-tight sm:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
