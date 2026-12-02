import type { CSSProperties } from "react";
import type { Metadata } from "next";
import QuoteForm from "@/components/ui/QuoteForm";
import {
  ADDRESS,
  assetUrl,
  EMAIL_DISPLAY,
  EMAIL_MAILTO,
  GOOGLE_REVIEWS_URL,
  LINKEDIN_LABEL,
  LINKEDIN_URL,
  MAP_EMBED_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREA,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Nicky | Gardening & Support Services in Armadale",
  description:
    "Contact Nicky's Gardening and Support Services in Armadale, WA. Call or text +61 497 660 768, email nickysgardeningandsupport@gmail.com, or request a free garden quote.",
  openGraph: {
    title: "Contact Nicky | Gardening & Support Services in Armadale",
    description:
      "Contact Nicky's Gardening and Support Services in Armadale, WA. Call or text +61 497 660 768, email nickysgardeningandsupport@gmail.com, or request a free garden quote.",
    images: [assetUrl("/assets/hero-poster.jpg")],
  },
};

const HOURS = [
  { day: "Monday – Friday", value: "7:00 AM – 4:00 PM" },
  { day: "Saturday", value: "By arrangement" },
  { day: "Sunday", value: "Closed" },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:py-32 lg:px-8 lg:py-40">
          <p
            className="hero-reveal font-display text-lg italic text-blush-300"
            style={{ "--d": "80ms" } as CSSProperties}
          >
            Let&apos;s chat
          </p>
          <h1
            className="hero-reveal mt-3 max-w-4xl font-display text-4xl font-medium tracking-tight text-cream sm:text-5xl lg:text-6xl"
            style={{ "--d": "120ms" } as CSSProperties}
          >
            Contact Nicky
          </h1>
          <p
            className="hero-reveal mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg"
            style={{ "--d": "220ms" } as CSSProperties}
          >
            Call, text or email — Nicky will get back to you as soon as she&apos;s out of the
            garden. Free quotes, friendly advice, no pressure.
          </p>
        </div>
      </section>

      <section id="contact-form" className="section-gradient scroll-mt-24 py-24 text-white sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-start lg:gap-24">
            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
              <div className="space-y-5">
                <a href={PHONE_HREF} className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-blush-300 ring-1 ring-white/10 transition group-hover:bg-white/10">
                    <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-phone" /></svg>
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-white/40">
                      Call or text
                    </span>
                    <span className="mt-1 block text-lg font-semibold text-white">{PHONE_DISPLAY}</span>
                  </span>
                </a>
                <a href={EMAIL_MAILTO} className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-blush-300 ring-1 ring-white/10 transition group-hover:bg-white/10">
                    <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-mail" /></svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-white/40">Email</span>
                    <span className="mt-1 block break-all text-sm font-semibold text-white">
                      {EMAIL_DISPLAY}
                    </span>
                  </span>
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-blush-300 ring-1 ring-white/10 transition group-hover:bg-white/10">
                    <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-linkedin" /></svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-white/40">
                      LinkedIn
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-white">
                      {LINKEDIN_LABEL}
                    </span>
                  </span>
                </a>
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-blush-300 ring-1 ring-white/10">
                    <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-pin" /></svg>
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-white/40">
                      Location
                    </span>
                    <span className="mt-1 block text-base font-semibold text-white">{ADDRESS}</span>
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-blush-300 ring-1 ring-white/10">
                    <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-check" /></svg>
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-white/40">
                      Service area
                    </span>
                    <span className="mt-1 block text-base font-semibold text-white">{SERVICE_AREA}</span>
                  </span>
                </div>
              </div>

              <div className="mt-10">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">Business hours</p>
                <dl className="mt-3 space-y-2 text-sm">
                  {HOURS.map((row) => (
                    <div key={row.day} className="flex items-center justify-between gap-4">
                      <dt className="text-white/75">{row.day}</dt>
                      <dd className="font-medium text-white">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs text-white/40">
                  Out in the garden during the day — leave a message or text and Nicky will get
                  back to you.
                </p>
              </div>

              <div className="mt-10 overflow-hidden rounded-3xl">
                <iframe
                  src={MAP_EMBED_URL}
                  title="Google Map showing Nicky's Gardening and Support Services around Armadale, Western Australia"
                  className="block h-64 w-full border-0 bg-white/5"
                  loading="eager"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="mt-3 text-xs">
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blush-300 transition hover:text-blush"
                >
                  Open in Google Maps
                </a>
              </p>
            </div>

            <div
              data-reveal
              className="rounded-[2rem] bg-cream p-7 text-slate-900 opacity-0 translate-y-8 shadow-2xl shadow-black/20 transition-all duration-700 ease-out sm:p-9"
            >
              <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">Get a Free Quote</h2>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
