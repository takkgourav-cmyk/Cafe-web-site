import PageHero from "../_components/PageHero";
import PageShell from "../_components/PageShell";
import { ambienceImages, mapUrl } from "../_components/cafeData";

export const metadata = {
  title: "Contact | The Flamingo Jodhpur",
  description: "Contact The Flamingo Jodhpur, get directions, phone number, timings, and address.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Call, visit, or get directions."
        description="The Flamingo is located at G K Tower, Gaurav Path, Ratanada, Jodhpur."
        image={ambienceImages.contact}
      />
      <section
        className="bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(255,241,246,0.92),rgba(255,241,246,0.92)),url(${ambienceImages.plants})`,
        }}
      >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-5">
          {[
            ["Address", "4th Floor, Plot No. 4, G K Tower, Gaurav Path, Ratanada, Jodhpur, Rajasthan 342002"],
            ["Phone", "+91 78775 73264"],
            ["Hours", "11:30 AM - 11:30 PM"],
            ["Average", "Approx. Rs. 2,000 for two"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-[#f1a9c5] bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a40f49]">
                {label}
              </p>
              <p className="mt-3 text-lg font-semibold leading-7">{value}</p>
            </div>
          ))}
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full bg-[#a40f49] px-6 py-4 text-sm font-bold text-white"
          >
            Open Google Maps
          </a>
        </div>
        <div className="overflow-hidden rounded-lg border border-[#f1a9c5] bg-white shadow-sm">
          <iframe
            title="The Flamingo Jodhpur map"
            src="https://www.google.com/maps?q=The%20Flamingo%20G%20K%20Tower%20Ratanada%20Jodhpur&output=embed"
            className="h-[560px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
      </section>
    </PageShell>
  );
}
