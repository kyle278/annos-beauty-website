import Image from "next/image";
import Link from "next/link";
import type { PropsWithChildren } from "react";

import { Reveal } from "@/components/reveal";
import { bookingUrl, facebookUrl, siteData } from "@/data/site";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/booking", label: "Booking" },
];

export function SiteShell({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-[var(--color-porcelain)] text-[var(--color-mocha)]">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-[rgba(255,248,248,0.76)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 transition-transform duration-300 ease-out hover:scale-[1.01]">
            <Image
              src={siteData.logo}
              alt={siteData.name}
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-cover ring-2 ring-[var(--color-champagne)]"
            />
            <div>
              <p className="font-sans text-xs uppercase tracking-[0.32em] text-[var(--color-mocha)]">
                Carlow Salon
              </p>
              <p className="font-serif text-xl text-[var(--color-ink)]">
                {siteData.name}
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative font-sans text-sm font-semibold text-[var(--color-ink)] transition hover:text-[var(--color-petal-deep)] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[var(--color-petal-deep)] after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a href={bookingUrl} target="_blank" rel="noreferrer" className="button-primary">
            Book Now
          </a>
        </div>
        <nav className="border-t border-white/60 px-4 py-3 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-wrap gap-4">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-sans text-sm font-semibold text-[var(--color-ink)] transition hover:text-[var(--color-petal-deep)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="border-t border-[rgba(35,24,29,0.08)] bg-[var(--color-ink)] text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:px-8">
          <Reveal className="space-y-4">
            <p className="eyebrow text-[var(--color-champagne)]">Annos Beauty</p>
            <h2 className="font-serif text-3xl">Feel looked after from the first click to the final mirror check.</h2>
            <p className="max-w-xl text-sm leading-7 text-white/72">{siteData.intro}</p>
          </Reveal>

          <Reveal className="space-y-3" delay={80}>
            <h3 className="font-serif text-2xl">Visit</h3>
            <p className="text-sm leading-7 text-white/72">
              {siteData.addressLines.join(", ")}
            </p>
            <a href={`tel:${siteData.phone}`} className="footer-link">
              {siteData.phone}
            </a>
            <a href={`mailto:${siteData.email}`} className="footer-link">
              {siteData.email}
            </a>
          </Reveal>

          <Reveal className="space-y-3" delay={160}>
            <h3 className="font-serif text-2xl">Plan Your Visit</h3>
            <div className="flex flex-col gap-3">
              <a href={bookingUrl} target="_blank" rel="noreferrer" className="button-primary text-center">
                Book Online
              </a>
              <Link href="/booking" className="button-secondary text-center">
                Request a Consultation
              </Link>
              <a href={facebookUrl} target="_blank" rel="noreferrer" className="footer-link">
                Follow on Facebook
              </a>
            </div>
          </Reveal>
        </div>
      </footer>
    </div>
  );
}
