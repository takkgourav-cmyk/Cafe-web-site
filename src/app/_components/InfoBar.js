import { details } from "./cafeData";

export default function InfoBar() {
  return (
    <section className="border-y border-[#f1a9c5] bg-[#fff1f6] shadow-sm">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 py-6 sm:grid-cols-4 sm:px-8">
        {details.map(([label, value]) => (
          <div key={label} className="px-3 py-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a40f49]">
              {label}
            </p>
            <p className="mt-2 text-sm font-semibold leading-6 text-[#32111f] sm:text-base">
              {value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
