import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { assetUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gardening & Support Services in Armadale | Nicky's Gardening",
  description:
    "Lawn mowing, garden maintenance, hedging, makeovers, clean-ups, pressure cleaning and support services around Armadale, Byford and the Perth Hills. Women-owned. Free quotes.",
  openGraph: {
    title: "Gardening & Support Services in Armadale | Nicky's Gardening",
    description:
      "Lawn mowing, garden maintenance, hedging, makeovers, clean-ups, pressure cleaning and support services around Armadale, Byford and the Perth Hills. Women-owned. Free quotes.",
    images: [assetUrl("/assets/hero-poster.jpg")],
  },
};

const PROCESS = [
  "A friendly hello",
  "Your free quote",
  "Garden day",
  "Tidy finish",
];

const SUPPORT_OPTIONS = [
  {
    icon: "icon-heart",
    title: "Community Support",
    text: "A friendly face and a helping hand — company, conversation and support around the home.",
  },
  {
    icon: "icon-bag",
    title: "Shopping",
    text: "Groceries and errands picked up and delivered, so the week runs a little easier.",
  },
  {
    icon: "icon-leaf",
    title: "Individualised Support",
    text: "Flexible help shaped around your routine — from small tasks to ongoing assistance.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:py-32 lg:px-8 lg:py-40">
          <p
            className="hero-reveal font-display text-lg italic text-blush-300"
            style={{ "--d": "80ms" } as CSSProperties}
          >
            How I can help
          </p>
          <h1
            className="hero-reveal mt-3 max-w-4xl font-display text-4xl font-medium tracking-tight text-cream sm:text-5xl lg:text-6xl"
            style={{ "--d": "120ms" } as CSSProperties}
          >
            Garden care, with heart
          </h1>
          <p
            className="hero-reveal mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg"
            style={{ "--d": "220ms" } as CSSProperties}
          >
            From the regular mow to the big clean-up — and a helping hand beyond the garden gate.
            All work is done personally by Nicky, with a woman&apos;s touch and a neighbour&apos;s
            care.
          </p>
        </div>
      </section>

      <section id="garden-care" className="scroll-mt-24 bg-white py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
              <p className="font-display text-lg italic text-accent">Lawns &amp; regular care</p>
              <h2 className="mt-3 max-w-xl font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Lawn &amp; Garden Care
              </h2>
              <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
                The fortnightly or monthly visit that keeps everything looking loved. Mowing at the
                right height, crisp edging, whipper snipping, hand weeding and hedging — plus little
                jobs as they come up around the garden.
              </p>
              <p className="mt-5 max-w-lg text-base leading-8 text-slate-600">
                Regular care is more than a tidy-up: it keeps lawns healthy through the heat,
                stops weeds setting seed and keeps hedges shaped. Every visit finishes with the
                clippings and green waste taken away.
              </p>
              <ul className="mt-6 grid gap-3 text-[15px] leading-7 text-slate-600 sm:grid-cols-2">
                {[
                  "Lawn mowing & edging",
                  "Whipper snipping",
                  "Hand weeding",
                  "Hedge trimming & pruning",
                  "Verge & path care",
                  "Green waste removed",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <svg className="mt-1 h-4.5 w-4.5 shrink-0 text-sage-dark" aria-hidden="true">
                      <use href="#icon-check" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out"
            >
              <img
                src={assetUrl("/assets/work/mowing-edging.jpg")}
                alt="Freshly mowed and edged lawn along a verge with a tidy garden bed"
                width="1400"
                height="1418"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-card"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="makeovers" className="scroll-mt-24 bg-mist py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 ease-out lg:order-2"
            >
              <p className="font-display text-lg italic text-accent">New gardens, new life</p>
              <h2 className="mt-3 max-w-xl font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Makeovers &amp; Planting
              </h2>
              <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
                A fresh start for a tired bed, a whole new garden or a waterwise native makeover —
                planned around your soil, your space and how much time you want to spend watering.
              </p>
              <p className="mt-5 max-w-lg text-base leading-8 text-slate-600">
                Nicky prepares the bed properly, plants natives and hardy favourites that suit the
                Perth Hills, and finishes with a deep layer of mulch. Bonus: free garden advice and
                ongoing care plans, so everything thrives.
              </p>
              <ul className="mt-6 grid gap-3 text-[15px] leading-7 text-slate-600 sm:grid-cols-2">
                {[
                  "Garden design advice",
                  "Native & waterwise planting",
                  "Garden bed preparation",
                  "Mulching & soil care",
                  "Stone edging & borders",
                  "Ongoing maintenance plans",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <svg className="mt-1 h-4.5 w-4.5 shrink-0 text-sage-dark" aria-hidden="true">
                      <use href="#icon-check" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out lg:order-1"
            >
              <img
                src={assetUrl("/assets/work/garden-setup-armadale.jpg")}
                alt="Native garden bed makeover with stone edging and fresh mulch in Armadale"
                width="1400"
                height="1426"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-card"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="cleanups" className="scroll-mt-24 bg-white py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
              <p className="font-display text-lg italic text-accent">When it&apos;s gotten away</p>
              <h2 className="mt-3 max-w-xl font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Clean-ups &amp; Clearances
              </h2>
              <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
                Overgrown blocks, end-of-lease gardens, side access buried in weeds, branches that
                need taking down or paving that has gone green — the big jobs that make the biggest
                difference.
              </p>
              <p className="mt-5 max-w-lg text-base leading-8 text-slate-600">
                Big clean-ups are quoted after a walk-around, so there are no surprises. Nicky
                brings the tools, gets stuck in and leaves the site clear, raked and ready.
              </p>
              <ul className="mt-6 grid gap-3 text-[15px] leading-7 text-slate-600 sm:grid-cols-2">
                {[
                  "Overgrown yard clear-outs",
                  "End-of-lease tidy-ups",
                  "Tree limb & shrub removal",
                  "Side passage clearing",
                  "Pressure cleaning",
                  "Rubbish & green waste removal",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <svg className="mt-1 h-4.5 w-4.5 shrink-0 text-sage-dark" aria-hidden="true">
                      <use href="#icon-check" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out"
            >
              <img
                src={assetUrl("/assets/work/end-of-lease-clean.jpg")}
                alt="Before and after a full end-of-lease backyard clean-up"
                width="1400"
                height="1412"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-card"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="support" className="scroll-mt-24 bg-mist py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
              <p className="font-display text-lg italic text-accent">More than a gardener</p>
              <h2 className="mt-3 max-w-xl font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Support Services
              </h2>
              <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
                Looking after a garden is also looking after the people in it. For clients who
                could use a little extra help, Nicky offers friendly support alongside — or
                separate from — garden visits.
              </p>
              <div className="mt-8 space-y-4">
                {SUPPORT_OPTIONS.map((option) => (
                  <div
                    key={option.title}
                    className="flex gap-4 rounded-3xl border border-ink/5 bg-white p-5 shadow-sm"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-accent-dark">
                      <svg className="h-6 w-6" aria-hidden="true"><use href={`#${option.icon}`} /></svg>
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium text-ink">{option.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{option.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-accent-dark">
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-heart" /></svg>
                  Women-owned
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-sage-dark">
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-leaf" /></svg>
                  LGBTQ+ friendly
                </span>
              </div>
            </div>
            <figure
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out"
            >
              <div className="overflow-hidden rounded-[2.5rem] bg-cream p-3 shadow-card">
                <img
                  src={assetUrl("/assets/nicky-illustration.jpg")}
                  alt="Illustration of a female gardener and an older client with community support, shopping and individualised support on a checklist"
                  width="1100"
                  height="1165"
                  loading="lazy"
                  className="w-full rounded-[2rem] object-cover"
                />
              </div>
              <figcaption className="mt-4 text-center font-display text-sm italic text-slate-500">
                Community support, shopping and individualised support — with a smile.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <p className="font-display text-lg italic text-accent">Simple &amp; personal</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
              How a visit works
            </h2>
          </div>
          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, index) => (
              <li
                key={step}
                data-reveal
                className="opacity-0 translate-y-8 transition-all duration-700 ease-out"
              >
                <span className="font-display text-2xl italic text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 font-display text-xl text-ink">{step}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {index === 0 && "Call, text or send the form — tell Nicky what your garden needs."}
                  {index === 1 && "A walk around the garden and a clear, no-obligation quote."}
                  {index === 2 && "Nicky arrives on time with the tools and gets to work."}
                  {index === 3 && "Everything cleaned up, green waste gone and a garden you love."}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-gradient py-24 text-white sm:py-28">
        <div
          data-reveal
          className="mx-auto max-w-3xl px-5 text-center opacity-0 translate-y-8 transition-all duration-700 ease-out"
        >
          <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Ready for a garden you love?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/70">
            Tell Nicky what needs doing — big or small — and she&apos;ll take care of the rest.
          </p>
          <Link
            href="/contact#contact-form"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold text-white transition hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-300"
          >
            Get a Free Quote
            <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-arrow" /></svg>
          </Link>
        </div>
      </section>
    </>
  );
}
