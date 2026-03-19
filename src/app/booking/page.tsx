"use client";

import { FormEvent, useState } from "react";

import { Reveal } from "@/components/reveal";
import { bookingUrl, siteData } from "@/data/site";
import { getPortalTrackingFields, trackPortalEvent } from "@/lib/portal-tracking";

type Status = {
  type: "idle" | "success" | "error";
  message?: string;
};

async function parseSubmitResponse(response: Response) {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    const result = (await response.json()) as { ok?: boolean; message?: string };
    return {
      ok: Boolean(result.ok),
      message: result.message || (response.ok ? "Request completed." : "Request failed."),
    };
  }

  const text = await response.text();
  return {
    ok: response.ok,
    message: text.trim() || (response.ok ? "Request completed." : `Request failed with HTTP ${response.status}.`),
  };
}

export default function BookingPage() {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle" });
    const form = event.currentTarget;

    const formData = new FormData(form);
    const fields = Object.fromEntries(formData.entries());
    const tracking = getPortalTrackingFields();

    trackPortalEvent(
      "form_submit",
      {
        page_path: `${window.location.pathname}${window.location.search}`,
      },
      {
        form_slug: "consultation-request",
        form_id: "consultation-request",
        page_type: "booking",
      },
    );

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch("/api/portal-form-submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formSlug: "consultation-request",
          fields,
          tracking,
        }),
        signal: controller.signal,
      });

      const result = await parseSubmitResponse(response);

      setStatus({
        type: result.ok ? "success" : "error",
        message: result.message,
      });

      if (result.ok) {
        form.reset();
      }
    } catch (error) {
      console.error("Portal form submit failed", error);

      const message =
        error instanceof Error && error.name === "AbortError"
          ? "The enquiry request timed out before the portal responded. Please try again."
          : "Your message could not be sent right now. Please try again in a moment.";

      setStatus({
        type: "error",
        message,
      });
    } finally {
      window.clearTimeout(timeout);
      setIsSubmitting(false);
    }
  }

  return (
    <section className="section-shell">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="relative overflow-hidden rounded-[2.25rem] bg-[var(--color-ink)] p-8 text-white shadow-soft" direction="left">
          <div className="pointer-events-none absolute -right-14 top-8 h-52 w-52 rounded-full bg-[rgba(255,219,229,0.14)] blur-3xl" />
          <p className="eyebrow text-[var(--color-champagne)]">Booking</p>
          <h1 className="font-serif text-5xl leading-[0.95]">Choose instant online booking or request a tailored recommendation.</h1>
          <p className="mt-5 text-sm leading-7 text-white/74">
            If you already know the appointment you want, the fastest route is online booking. If you want advice first, send a quick message and the salon can help point you in the right direction.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            <a href={bookingUrl} target="_blank" rel="noreferrer" className="button-primary text-center">
              Book Online Now
            </a>
            <a href={`tel:${siteData.phone}`} className="button-secondary border-white/20 bg-white/10 text-center text-white hover:bg-white hover:text-[var(--color-ink)]">
              Call {siteData.phone}
            </a>
          </div>

          <div className="mt-10 rounded-[1.75rem] bg-white/10 p-6">
            <h2 className="font-serif text-3xl">What to mention in your enquiry</h2>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-white/76">
              <li>Your preferred service or look</li>
              <li>Any timing or date preferences</li>
              <li>Whether this is a refresh, full transformation, or event appointment</li>
              <li>The best phone number or email for follow-up</li>
            </ul>
          </div>
        </Reveal>

        <Reveal className="premium-panel rounded-[2.25rem] p-8" delay={120}>
          <p className="eyebrow">Consultation Request</p>
          <h2 className="mt-3 font-serif text-4xl text-[var(--color-ink)]">Tell the salon what you have in mind.</h2>
          <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <input name="name" placeholder="Your name" required />
              <input name="phone" placeholder="Phone number" required />
            </div>
            <input type="email" name="email" placeholder="Email address" required />
            <select name="serviceInterest" defaultValue="">
              <option value="" disabled>
                Service you are interested in
              </option>
              <option>Colour & Balayage</option>
              <option>Ladies Hairdressing</option>
              <option>Hair Extensions</option>
              <option>Waxing & Threading</option>
              <option>Lashes & Tinting</option>
              <option>Children&apos;s Hair</option>
            </select>
            <textarea
              name="message"
              placeholder="Tell us what kind of appointment or result you are looking for"
              rows={6}
              required
            />
            <button type="submit" className="button-primary border-0" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Enquiry"}
            </button>
          </form>
          {status.message ? (
            <p className={`mt-4 text-sm ${status.type === "success" ? "text-[var(--color-petal-deep)]" : "text-red-600"}`}>
              {status.message}
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
