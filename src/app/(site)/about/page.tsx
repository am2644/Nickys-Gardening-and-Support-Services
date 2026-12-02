import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/site/Logo";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  LINKEDIN_LABEL,
  LINKEDIN_URL,
  assetUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About Nicky | A Local, Women-Owned Gardener in Armadale",
  description:
    "Meet Nicole (Nicky) Schwabe — the local woman behind Nicky's Gardening and Support Services in Armadale, WA. Gardener, handywoman and a friendly helping hand.",
  openGraph: {
    title: "About Nicky | A Local, Women-Owned Gardener in Armadale",
    description:
      "Meet Nicole (Nicky) Schwabe — the local woman behind Nicky's Gardening and Support Services in Armadale, WA. Gardener, handywoman and a friendly helping hand.",
    images: [assetUrl("/assets/nicky-illustration.jpg")],
  },
};

const stats = [
  { value: GOOGLE_RATING, label: "Google rating" },
  { value: `${GOOGLE_REVIEW_COUNT}`, label: "Five-star Google reviews" },
  { value: "3+", label: "Years caring for local gardens" },
  { value: "Local", label: "Women-owned & Armadale based" },
];

const VALUES = [
  {
    icon: "icon-heart",
    title: "Honest & reliable",
    text: "The person who quotes your job is the person who does it — on time, at the price agreed, with a friendly update along the way.",
  },
  {
    icon: "icon-leaf",
    title: "Care in every detail",
    text: "Clean edges, tidy beds and a site left neat. Nicky works the way you would want your own garden cared for.",
  },
  {
    icon: "icon-flower",
    title: "A helping hand",
    text: "Beyond gardening, support services like community support, shopping help and individualised support are here for clients who need them.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:py-32 lg:px-8 lg:py-40">
          <div
            className="hero-reveal mb-10"
            style={{ "--d": "60ms" } as CSSProperties}
          >
            <Logo size="lg" tone="light" />
          </div>
          <h1
            className="hero-reveal max-w-4xl font-display text-4xl font-medium tracking-tight text-cream sm:text-5xl lg:text-6xl"
            style={{ "--d": "120ms" } as CSSProperties}
          >
            Hello, I&apos;m <span className="italic text-blush-300">Nicky</span>
          </h1>
          <p
            className="hero-reveal mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg"
            style={{ "--d": "220ms" } as CSSProperties}
          >
            A local gardener, handywoman and a friendly helping hand — proudly women-owned and
            serving Armadale, Byford, Mount Richon and the surrounding suburbs.
          </p>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <figure
              data-reveal
              className="relative opacity-0 translate-y-8 transition-all duration-700 ease-out"
            >
              <div className="overflow-hidden rounded-[2.5rem] bg-mist p-3 shadow-card">
                <img
                  src={assetUrl("/assets/nicky-illustration.jpg")}
                  alt="Illustration of a smiling female gardener in a straw hat beside an older client, with a support services checklist"
                  width="1100"
                  height="1165"
                  loading="eager"
                  className="w-full rounded-[2rem] object-cover"
                />
              </div>
              <figcaption className="mt-4 text-center font-display text-sm italic text-slate-500">
                The illustration that inspired our logo — a gardener and support, side by side.
              </figcaption>
            </figure>

            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out">
              <p className="font-display text-lg italic text-accent">The person behind the name</p>
              <h2 className="mt-3 max-w-xl font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Meet Nicole &ldquo;Nicky&rdquo; Schwabe
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
                Nicky&apos;s Gardening and Support Services started with a simple idea: good garden
                work, done by someone you know and trust. Based in Armadale, the business is run by
                Nicole — Nicky to everyone she works for — and she is on site for every job, from the
                first quote to the final tidy-up.
              </p>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
                Her clients are homeowners, renters, older residents and small businesses across
                Armadale, Byford, Mount Richon, Thornlie and Huntingdale. Some book weekly lawn
                care; others call for a big one-off reset. The common thread in every review is the
                same: Nicky is trustworthy, caring, honest and wonderful with communication.
              </p>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
                She is also proud to run a women-owned, LGBTQ+ friendly business. If you have ever
                felt uneasy inviting a stranger into your garden, that matters — and it is part of
                why clients stay with her for years.
              </p>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-ink/15 bg-white px-5 py-3 text-sm font-semibold text-ink shadow-sm transition hover:border-accent/50 hover:text-accent-dark"
              >
                <svg className="h-4 w-4 text-accent" aria-hidden="true"><use href="#icon-linkedin" /></svg>
                {LINKEDIN_LABEL}
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-arrow" /></svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <p className="font-display text-lg italic text-accent">How it works around here</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Small business, big care
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {VALUES.map((value, index) => (
              <div
                key={value.title}
                data-reveal
                className={`rounded-[1.75rem] border border-ink/5 bg-white p-7 shadow-sm opacity-0 translate-y-8 transition-all duration-700 ease-out sm:p-8 ${
                  index === 1 ? "delay-100" : index === 2 ? "delay-200" : ""
                }`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blush text-accent-dark">
                  <svg className="h-6 w-6" aria-hidden="true"><use href={`#${value.icon}`} /></svg>
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium text-ink">{value.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-slate-600">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gradient py-24 text-white sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <p className="font-display text-lg italic text-blush-300">Trusted in the community</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Five stars, one local woman
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/60">
              A perfect Google rating, earned one garden at a time around Armadale and the
              surrounding suburbs.
            </p>
          </div>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                data-reveal
                className="opacity-0 translate-y-8 transition-all duration-700 ease-out"
              >
                <p className="font-display text-5xl text-blush-300">{stat.value}</p>
                <p className="mt-2 text-sm font-semibold text-white">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-xs text-white/40">
            Based on Nicky&apos;s Google Maps profile and reviews, December 2026.
          </p>
          <div className="mt-14 text-center">
            <Link
              href="/contact#contact-form"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold text-white transition hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-300"
            >
              Say hello to Nicky
              <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-arrow" /></svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
