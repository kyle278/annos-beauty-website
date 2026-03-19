import Image from "next/image";

import { ContactMap } from "@/components/sections";
import { highlights, siteData } from "@/data/site";

export default function AboutPage() {
  return (
    <>
      <section className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-5">
            <p className="eyebrow">About</p>
            <h1 className="section-title">A local beauty destination with a friendly atmosphere and a style-led finish.</h1>
            <p className="section-copy">
              Annos Beauty is positioned as a welcoming Carlow salon for clients who want great results without losing the personal touch. The current brand promise is simple and strong: hair and beauty under one roof, a warm welcome for new customers, and a salon experience clients can return to with confidence.
            </p>
            <p className="section-copy">
              This first draft keeps those strengths at the centre of the story while improving clarity, trust, and conversion flow. Visitors can quickly understand what the salon offers, where it is based, and how to book.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item} className="rounded-[1.5rem] border border-[var(--color-champagne)] bg-white px-5 py-5 text-sm font-semibold text-[var(--color-ink)] shadow-soft">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Image src="/images/gallery-4.jpg" alt="Beauty salon styling" width={640} height={760} className="h-80 w-full rounded-[2rem] object-cover shadow-soft" />
            <Image src="/images/gallery-5.jpg" alt="Hair colour result" width={640} height={760} className="h-80 w-full rounded-[2rem] object-cover shadow-soft sm:mt-12" />
          </div>
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2.25rem] bg-[var(--color-porcelain)] p-8 shadow-soft">
            <p className="eyebrow">Why Clients Choose Annos Beauty</p>
            <h2 className="section-title text-4xl">The right blend of trusted local service and polished beauty results.</h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-[var(--color-mocha)]">
              <li>Clients can book online quickly through the current salon booking flow.</li>
              <li>The service mix combines hair appointments and beauty upkeep in one location.</li>
              <li>The Carlow town centre location makes the salon convenient for regular visits.</li>
              <li>The tone of the existing brand suggests a salon that values repeat relationships, not one-off transactions.</li>
            </ul>
          </div>
          <div className="rounded-[2.25rem] bg-[var(--color-ink)] p-8 text-white shadow-soft">
            <p className="eyebrow text-[var(--color-champagne)]">Contact</p>
            <h2 className="font-serif text-4xl">Plan your next appointment with confidence.</h2>
            <p className="mt-5 text-sm leading-7 text-white/72">{siteData.intro}</p>
            <div className="mt-6 space-y-3 text-sm text-white/82">
              <p>{siteData.addressLines.join(", ")}</p>
              <p>{siteData.phone}</p>
              <p>{siteData.email}</p>
            </div>
          </div>
        </div>
      </section>

      <ContactMap />
    </>
  );
}
