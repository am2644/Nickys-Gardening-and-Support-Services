import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "@/components/ui/QuoteForm";
import ReviewsSwiper from "@/components/ui/ReviewsSwiper";
import { REVIEWS } from "@/lib/reviews";
import {
  ADDRESS,
  assetUrl,
  EMAIL_DISPLAY,
  EMAIL_MAILTO,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
  MAP_EMBED_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Nicky's Gardening & Support Services | Local Gardener in Armadale, WA",
  description:
    "Women-owned lawn mowing, garden maintenance, makeovers, clean-ups and support services around Armadale, Byford and the Perth Hills. 5.0 Google rating. Free quotes.",
  openGraph: {
    title: "Nicky's Gardening & Support Services | Local Gardener in Armadale, WA",
    description:
      "Women-owned lawn mowing, garden maintenance, makeovers, clean-ups and support services around Armadale, Byford and the Perth Hills. 5.0 Google rating. Free quotes.",
    images: [assetUrl("/assets/hero-poster.jpg")],
  },
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const SERVICES = [
  {
    href: "/services#garden-care",
    image: "/assets/work/mowing-edging.jpg",
    alt: "Freshly mowed and edged lawn with a tidy garden bed beside a verge",
    tag: "Every visit",
    title: "Lawn & Garden Care",
    text: "Mowing, edging, whipper snipping, hand weeding, hedging and pruning — the regular care that keeps everything looking loved.",
    cta: "See garden care",
  },
  {
    href: "/services#makeovers",
    image: "/assets/work/garden-setup-armadale.jpg",
    alt: "New native garden bed with stone edging and fresh mulch in Armadale",
    tag: "Transformations",
    title: "Garden Makeovers",
    text: "New beds, native planting, mulching and garden advice for a space that looks beautiful and handles Perth's summers.",
    cta: "Plan a makeover",
  },
  {
    href: "/services#cleanups",
    image: "/assets/work/end-of-lease-clean.jpg",
    alt: "Before and after an overgrown backyard brought back to a tidy lawn",
    tag: "One-off jobs",
    title: "Clean-ups & Clearances",
    text: "Overgrown yards, end-of-lease tidy-ups, tree work, side access clearances and pressure cleaning — big jobs made easy.",
    cta: "See clean-ups",
  },
  {
    href: "/services#support",
    image: "/assets/nicky-illustration.jpg",
    alt: "Illustration of a female gardener with a client and a support services checklist",
    tag: "With heart",
    title: "Support Services",
    text: "Community support, shopping help and individualised support for clients who could use a friendly hand around the home.",
    cta: "Explore support",
  },
];

const RECENT_PROJECTS = [
  {
    href: "/portfolio/5",
    image: "/assets/work/garden-setup-armadale.jpg",
    alt: "Complete native garden set-up in Armadale with stone edging and mulch",
    category: "Garden Makeover",
    title: "Complete Garden Set-up – Armadale",
  },
  {
    href: "/portfolio/1",
    image: "/assets/work/mowing-edging.jpg",
    alt: "Lawn mowed and edged to a crisp line along a verge",
    category: "Lawn Care",
    title: "Mowing & Edging",
  },
  {
    href: "/portfolio/7",
    image: "/assets/work/end-of-lease-clean.jpg",
    alt: "Backyard cleaned up at end of lease with long grass cut back",
    category: "Tidy-up",
    title: "End-of-Lease Tidy-up",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[78svh] items-center overflow-hidden bg-ink text-white">
        <video
          className="hero-video absolute inset-0 -z-10 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={assetUrl("/assets/hero-poster.jpg")}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={assetUrl("/assets/hero.mp4")} type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/10 to-ink/25" />

        <div className="mx-auto w-full max-w-7xl px-5 py-28 sm:py-36 lg:px-8 lg:py-40">
          <div className="max-w-5xl">
            <p
              className="hero-reveal mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-blush-300 backdrop-blur-sm"
              style={delay(80)}
            >
              <svg className="h-3.5 w-3.5" aria-hidden="true"><use href="#icon-flower" /></svg>
              Women-owned · Armadale, WA
            </p>
            <h1 className="font-display text-5xl font-medium leading-[0.98] tracking-tight text-cream sm:text-6xl lg:text-7xl xl:text-8xl">
              <span className="hero-word">
                <span className="hero-word-inner italic" style={delay(160)}>Nicky&apos;s</span>
              </span>{" "}
              <span className="hero-word">
                <span className="hero-word-inner" style={delay(240)}>Gardening</span>
              </span>
              <br />
              <span className="hero-word">
                <span className="hero-word-inner italic text-blush-300" style={delay(320)}>&amp;</span>
              </span>{" "}
              <span className="hero-word">
                <span className="hero-word-inner" style={delay(400)}>Support</span>
              </span>{" "}
              <span className="hero-word">
                <span className="hero-word-inner" style={delay(480)}>Services</span>
              </span>
            </h1>

            <p
              className="hero-reveal mt-7 max-w-xl text-base leading-7 text-white/85 sm:text-lg"
              style={delay(600)}
            >
              A local woman who treats your garden like her own — mowing, weeding, pruning,
              makeovers and a friendly helping hand. Proudly serving Armadale, Byford and the Perth
              Hills.
            </p>

            <div
              className="hero-reveal mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={delay(720)}
            >
              <a
                href="#quote"
                className="hero-btn hero-btn-primary inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold text-white hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-300"
              >
                Request a Free Quote
                <svg className="hero-arrow h-4 w-4" aria-hidden="true"><use href="#icon-arrow" /></svg>
              </a>
              <a
                href={PHONE_HREF}
                className="hero-btn hero-btn-secondary inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-bold text-white hover:border-white/50 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg className="hero-phone-icon h-4 w-4 text-blush-300" aria-hidden="true">
                  <use href="#icon-phone" />
                </svg>
                Call {PHONE_DISPLAY}
              </a>
            </div>

            <div
              className="hero-reveal mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/75"
              style={delay(840)}
            >
              <span className="flex items-center gap-2">
                <span className="hero-stars flex gap-0.5 text-blush-300" role="img" aria-label="5 out of 5 stars">
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                </span>
                {GOOGLE_RATING} on Google · {GOOGLE_REVIEW_COUNT} reviews
              </span>
              <span className="hidden h-4 w-px bg-white/25 sm:block" />
              <span className="inline-flex items-center gap-1.5">
                <svg className="h-4 w-4 text-sage" aria-hidden="true"><use href="#icon-heart" /></svg>
                LGBTQ+ friendly
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="petal-gradient scroll-mt-24 py-28 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <p className="font-display text-lg italic text-accent">With care, by Nicky</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Everything your garden needs — and a helping hand at home
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
              From a regular mow to a whole garden reset, Nicky does the work herself, start to
              finish. Same friendly face, same thoughtful care, every visit.
            </p>
          </div>

          <div className="mt-16 grid gap-7 sm:grid-cols-2">
            {SERVICES.map((service, index) => (
              <article
                key={service.href}
                data-reveal
                className={`group flex flex-col overflow-hidden rounded-[2rem] border border-ink/5 bg-white shadow-soft opacity-0 translate-y-8 transition-all duration-700 ease-out ${
                  index % 2 === 1 ? "delay-100" : ""
                }`}
              >
                <Link
                  href={service.href}
                  className="relative block aspect-[16/10] overflow-hidden bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <img
                    src={assetUrl(service.image)}
                    alt={service.alt}
                    width="1400"
                    height="875"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-dark backdrop-blur-sm">
                    {service.tag}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <h3 className="font-display text-2xl font-medium text-ink">
                    <Link href={service.href} className="transition hover:text-accent-dark">
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 text-[15px] leading-7 text-slate-600">{service.text}</p>
                  <Link
                    href={service.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent-dark transition hover:text-accent"
                  >
                    {service.cta}
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
                      <use href="#icon-arrow" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="meet-nicky" className="bg-mist py-28 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
            <figure
              data-reveal
              className="relative opacity-0 translate-y-8 transition-all duration-700 ease-out"
            >
              <div className="overflow-hidden rounded-[2.5rem] bg-cream p-3 shadow-card">
                <img
                  src={assetUrl("/assets/nicky-illustration.jpg")}
                  alt="Illustration of a smiling female gardener in a straw hat beside an older client holding a support services checklist"
                  width="1100"
                  height="1165"
                  loading="lazy"
                  className="w-full rounded-[2rem] object-cover"
                />
              </div>
              <figcaption className="mt-4 text-center font-display text-sm italic text-slate-500">
                The illustration behind our logo — gardening and support, hand in hand.
              </figcaption>
            </figure>

            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out">
              <p className="font-display text-lg italic text-accent">Meet Nicky</p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
                A local woman your garden can trust
              </h2>
              <p className="mt-6 text-base leading-8 text-slate-600">
                Nicky&apos;s Gardening and Support Services is a small, women-owned business based
                in Armadale. Nicky quotes every job herself and is the person in your garden on the
                day — no crews, no handovers.
              </p>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Her clients describe the same things again and again: trustworthy, caring, very
                honest, and wonderful with communication. Add a genuine eye for detail and it is no
                wonder the reviews are all five stars.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-accent-dark">
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-heart" /></svg>
                  Women-owned
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-sage-dark">
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-leaf" /></svg>
                  LGBTQ+ friendly
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-ink">
                  <svg className="h-4 w-4 text-accent" aria-hidden="true"><use href="#icon-star" /></svg>
                  {GOOGLE_RATING} Google rating
                </span>
              </div>
              <Link
                href="/about"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-cream transition hover:bg-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Get to know Nicky
                <svg className="h-4 w-4 text-blush-300" aria-hidden="true"><use href="#icon-arrow" /></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-24 bg-cream py-28 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div
            data-reveal
            className="grid gap-10 opacity-0 translate-y-8 transition-all duration-700 ease-out lg:grid-cols-[1.2fr_1fr] lg:items-end"
          >
            <div>
              <p className="font-display text-lg italic text-accent">Kind words</p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Loved by local gardens
              </h2>
            </div>

            <div className="lg:justify-self-end">
              <div className="inline-flex items-center gap-4 rounded-3xl bg-white px-5 py-4 shadow-soft">
                <span className="font-display text-4xl text-ink">{GOOGLE_RATING}</span>
                <div>
                  <span className="flex gap-0.5 text-accent" role="img" aria-label="5 out of 5 stars">
                    <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                    <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                    <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                    <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                    <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                  </span>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                    {GOOGLE_REVIEW_COUNT} Google reviews
                  </p>
                </div>
              </div>
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-2 text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 transition hover:text-accent-dark"
              >
                See all reviews on Google
                <svg className="h-3.5 w-3.5" aria-hidden="true"><use href="#icon-arrow" /></svg>
              </a>
            </div>
          </div>

          <div
            data-reveal
            className="mt-20 opacity-0 translate-y-8 transition-all duration-700 ease-out"
          >
            <ReviewsSwiper reviews={REVIEWS} />
          </div>

          <p className="mt-8 text-center text-xs text-slate-500">
            Reviews sourced from Google Maps, December 2026.
          </p>
        </div>
      </section>

      <section id="recent-work" className="scroll-mt-24 bg-mist py-28 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div
            data-reveal
            className="flex flex-col gap-8 opacity-0 translate-y-8 transition-all duration-700 ease-out xl:flex-row xl:items-end xl:justify-between"
          >
            <div className="max-w-2xl">
              <p className="font-display text-lg italic text-accent">Glimpses from the garden</p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Recent transformations
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                Before-and-afters from real jobs around Armadale, Byford, Thornlie, Leeming and
                beyond — a little proof of what a day in the garden can do.
              </p>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-white transition hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View all our work
              <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-arrow" /></svg>
            </Link>
          </div>

          <div
            data-reveal
            className="mt-14 grid gap-6 opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out sm:grid-cols-2 lg:grid-cols-3"
          >
            {RECENT_PROJECTS.map((project) => (
              <Link
                key={project.href}
                href={project.href}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-ink/5 bg-white shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <img
                    src={assetUrl(project.image)}
                    alt={project.alt}
                    width="1600"
                    height="1200"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-dark backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 items-center justify-between gap-4 p-5">
                  <h3 className="font-display text-lg leading-snug text-ink">{project.title}</h3>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist text-ink transition group-hover:bg-accent group-hover:text-white"
                    aria-hidden="true"
                  >
                    <svg className="h-4 w-4"><use href="#icon-arrow" /></svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="quote" className="section-gradient scroll-mt-24 py-28 text-white sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-start lg:gap-24">
            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
              <p className="font-display text-lg italic text-blush-300">Say hello</p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
                Request a free garden quote
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-white/70">
                Tell us about your garden — a regular mow, a one-off clean-up, a makeover or a
                helping hand at home. Nicky will get back to you with a free, no-obligation quote.
              </p>

              <div className="mt-9 space-y-5">
                <a href={PHONE_HREF} className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-blush-300 ring-1 ring-white/10 transition group-hover:bg-white/10">
                    <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-phone" /></svg>
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-white/40">
                      Call or text
                    </span>
                    <span className="mt-1 block text-lg font-semibold text-white">
                      {PHONE_DISPLAY}
                    </span>
                  </span>
                </a>
                <a href={EMAIL_MAILTO} className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-blush-300 ring-1 ring-white/10 transition group-hover:bg-white/10">
                    <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-mail" /></svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-white/40">
                      Email
                    </span>
                    <span className="mt-1 block break-words text-sm font-semibold text-white">
                      {EMAIL_DISPLAY}
                    </span>
                  </span>
                </a>
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-blush-300 ring-1 ring-white/10">
                    <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-pin" /></svg>
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-white/40">
                      Based in
                    </span>
                    <span className="mt-1 block text-base font-semibold text-white">{ADDRESS}</span>
                  </span>
                </div>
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
              <h3 className="font-display text-2xl font-medium text-ink sm:text-3xl">Get a Free Quote</h3>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
