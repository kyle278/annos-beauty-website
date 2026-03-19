import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { BookingBanner } from "@/components/sections";
import { services } from "@/data/site";

export default function ServicesPage() {
  return (
    <>
      <section className="section-shell">
        <Reveal className="mx-auto max-w-3xl space-y-5 text-center">
          <p className="eyebrow">Services</p>
          <h1 className="section-title">Hair and beauty services that make everyday appointments feel worth looking forward to.</h1>
          <p className="section-copy mx-auto">
            Explore the service categories currently highlighted across the Annos Beauty brand. This draft keeps the focus on outcomes and booking intent while leaving room for a fuller menu and prices when those details are confirmed.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} as="article" className="service-card" delay={index * 90}>
              <Image src={service.image} alt={service.title} width={640} height={640} className="h-72 w-full rounded-[1.75rem] object-cover" />
              <div className="space-y-3">
                <h2 className="font-serif text-3xl text-[var(--color-ink)]">{service.title}</h2>
                <p className="text-sm leading-7">{service.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <BookingBanner />
    </>
  );
}
