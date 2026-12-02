import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";
import { prisma } from "@/lib/db";
import { assetUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Work | Garden Projects in Armadale & Perth's South-East",
  description:
    "Before-and-after photos from real gardens around Armadale, Byford, Thornlie, Leeming and Huntingdale — mowing, makeovers, hedging, clean-ups and more.",
  openGraph: {
    title: "Our Work | Garden Projects in Armadale & Perth's South-East",
    description:
      "Before-and-after photos from real gardens around Armadale, Byford, Thornlie, Leeming and Huntingdale — mowing, makeovers, hedging, clean-ups and more.",
    images: [assetUrl("/assets/work/garden-setup-armadale.jpg")],
  },
};

type PortfolioPageProps = {
  searchParams: Promise<{ filter?: string | string[] }>;
};

export default async function PortfolioPage({ searchParams }: PortfolioPageProps) {
  const { filter } = await searchParams;
  const items = await prisma.portfolioItem.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    select: { id: true, title: true, category: true, imageUrl: true },
  });
  const initialFilter = typeof filter === "string" ? filter : undefined;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:py-32 lg:px-8 lg:py-40">
          <p
            className="hero-reveal font-display text-lg italic text-blush-300"
            style={{ "--d": "80ms" } as CSSProperties}
          >
            Before &amp; after
          </p>
          <h1
            className="hero-reveal mt-3 max-w-4xl font-display text-4xl font-medium tracking-tight text-cream sm:text-5xl lg:text-6xl"
            style={{ "--d": "120ms" } as CSSProperties}
          >
            Our Work
          </h1>
          <p
            className="hero-reveal mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg"
            style={{ "--d": "220ms" } as CSSProperties}
          >
            Real gardens, real transformations. A look at recent jobs around Armadale, Byford,
            Mount Richon, Thornlie, Leeming and Huntingdale.
          </p>
        </div>
      </section>

      <section className="petal-gradient py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <p className="font-display text-lg italic text-accent">From the garden</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Recent projects, real gardens
            </h2>
          </div>

          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <PortfolioGallery items={items} initialFilter={initialFilter} />
          </div>
        </div>
      </section>

      <section className="section-gradient py-24 text-white sm:py-28">
        <div
          data-reveal
          className="mx-auto max-w-3xl px-5 text-center opacity-0 translate-y-8 transition-all duration-700 ease-out"
        >
          <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Could this be your garden next?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/70">
            Send Nicky a photo or tell her what needs doing — she&apos;ll come back with a free
            quote.
          </p>
          <Link
            href="/contact#contact-form"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold text-white transition hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-300"
          >
            Request a Free Quote
            <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-arrow" /></svg>
          </Link>
        </div>
      </section>
    </>
  );
}
