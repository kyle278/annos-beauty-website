import Image from "next/image";
import Link from "next/link";

import { bookingUrl, faqs, highlights, services, siteData } from "@/data/site";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0">
        <Image src={siteData.heroImage} alt="" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(35,24,29,0.84),rgba(35,24,29,0.35))]" />
      </div>
      <div className="relative mx-auto grid min-h-[82svh] max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="space-y-8 text-white">
          <p className="eyebrow text-[var(--color-champagne)]">Hair and Beauty Salon in Carlow</p>
          <div className="space-y-5">
            <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
              Beautiful appointments, warm welcomes, and salon results that feel like you.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-white/82 sm:text-lg">
              From colour and balayage to beauty maintenance and confidence-boosting finishing touches, Annos Beauty brings hair and beauty together under one roof in the heart of Carlow.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a href={bookingUrl} target="_blank" rel="noreferrer" className="button-primary">
              Book Your Appointment
            </a>
            <Link href="/services" className="button-secondary border-white/30 bg-white/10 text-white hover:bg-white hover:text-[var(--color-ink)]">
              Explore Services
            </Link>
          </div>
        </div>

        <div className="grid gap-4 rounded-[2rem] border border-white/15 bg-white/12 p-6 backdrop-blur md:grid-cols-2">
          {highlights.map((highlight) => (
            <div key={highlight} className="rounded-[1.5rem] bg-white/14 p-5">
              <p className="font-serif text-2xl text-white">{highlight}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IntroSection() {
  return (
    <section className="section-shell">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="space-y-5">
          <p className="eyebrow">A Salon That Feels Personal</p>
          <h2 className="section-title">A polished, friendly space for regular appointments and fresh confidence.</h2>
          <p className="section-copy">
            Annos Beauty is built around the kind of visit clients want to come back to: a central Carlow location, a welcoming atmosphere, and a service list that covers both hair and beauty needs without the stress of hopping between providers.
          </p>
          <p className="section-copy">
            Whether you are refreshing your colour, planning a new look, tidying brows, or getting ready for an event, the focus stays on results that suit your style and a visit that feels easy from start to finish.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Image src="/images/gallery-1.jpg" alt="Salon hair styling" width={640} height={720} className="h-72 w-full rounded-[2rem] object-cover shadow-soft sm:h-80" />
          <Image src="/images/gallery-2.jpg" alt="Beauty treatment" width={640} height={720} className="h-72 w-full rounded-[2rem] object-cover shadow-soft sm:mt-12 sm:h-80" />
        </div>
      </div>
    </section>
  );
}

export function ServicesPreview() {
  return (
    <section className="section-shell bg-white">
      <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-4">
          <p className="eyebrow">Popular Services</p>
          <h2 className="section-title max-w-2xl">Hair and beauty services designed for everyday upkeep and standout moments.</h2>
        </div>
        <Link href="/services" className="button-secondary max-w-max">
          View All Services
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <article key={service.title} className="service-card">
            <Image src={service.image} alt={service.title} width={640} height={520} className="h-64 w-full rounded-[1.75rem] object-cover" />
            <div className="space-y-3 p-1">
              <h3 className="font-serif text-2xl text-[var(--color-ink)]">{service.title}</h3>
              <p className="text-sm leading-7 text-[var(--color-mocha)]">{service.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function BookingBanner() {
  return (
    <section className="section-shell">
      <div className="rounded-[2.5rem] bg-[var(--color-ink)] px-6 py-10 text-white shadow-soft sm:px-10 lg:flex lg:items-center lg:justify-between">
        <div className="space-y-3">
          <p className="eyebrow text-[var(--color-champagne)]">Ready When You Are</p>
          <h2 className="font-serif text-4xl">Book online or ask for guidance before you commit.</h2>
          <p className="max-w-2xl text-sm leading-7 text-white/72">
            Choose the service that feels right, or send a quick enquiry if you would like help deciding between colour, styling, or beauty appointments.
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-4 lg:mt-0">
          <a href={bookingUrl} target="_blank" rel="noreferrer" className="button-primary text-center">
            Book Through Phorest
          </a>
          <Link href="/booking" className="button-secondary border-white/20 bg-white/10 text-center text-white hover:bg-white hover:text-[var(--color-ink)]">
            Request a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}

export function StorySection() {
  return (
    <section className="section-shell bg-white">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Image src="/images/gallery-3.jpg" alt="Salon result" width={900} height={1200} className="h-[34rem] w-full rounded-[2.5rem] object-cover shadow-soft" />
        <div className="space-y-5">
          <p className="eyebrow">About Annos Beauty</p>
          <h2 className="section-title">A local salon experience that combines style, comfort, and consistency.</h2>
          <p className="section-copy">
            The current brand already communicates something valuable: Annos Beauty is not trying to feel distant or intimidating. It is a local salon where regulars feel at home, new clients are welcome, and appointments are about looking good while feeling looked after.
          </p>
          <p className="section-copy">
            This draft keeps that warmth while elevating the presentation with clearer messaging, stronger structure, and a booking-first user journey that helps more of the right clients take the next step.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="rounded-[1.25rem] border border-[var(--color-champagne)] bg-[var(--color-porcelain)] px-4 py-4 text-sm font-semibold text-[var(--color-ink)]">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="section-shell">
      <div className="mx-auto max-w-3xl space-y-6 text-center">
        <p className="eyebrow">Frequently Asked Questions</p>
        <h2 className="section-title">Helpful answers before you book.</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-3xl gap-4">
        {faqs.map((faq) => (
          <article key={faq.question} className="rounded-[1.75rem] border border-[var(--color-champagne)] bg-white p-6 shadow-soft">
            <h3 className="font-serif text-2xl text-[var(--color-ink)]">{faq.question}</h3>
            <p className="mt-3 text-sm leading-7 text-[var(--color-mocha)]">{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ContactMap() {
  return (
    <section className="section-shell bg-white">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2.25rem] bg-[var(--color-porcelain)] p-8 shadow-soft">
          <p className="eyebrow">Visit The Salon</p>
          <h2 className="section-title text-4xl">Find Annos Beauty in central Carlow.</h2>
          <div className="mt-6 space-y-4 text-sm leading-7 text-[var(--color-mocha)]">
            <p>{siteData.addressLines.join(", ")}</p>
            <p>
              Call <a href={`tel:${siteData.phone}`} className="text-[var(--color-petal-deep)]">{siteData.phone}</a>
            </p>
            <p>
              Email <a href={`mailto:${siteData.email}`} className="text-[var(--color-petal-deep)]">{siteData.email}</a>
            </p>
          </div>
        </div>
        <iframe
          title="Annos Beauty map"
          src={siteData.mapEmbedUrl}
          className="min-h-[24rem] w-full rounded-[2.25rem] border-0 shadow-soft"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
