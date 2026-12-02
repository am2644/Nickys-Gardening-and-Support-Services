import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog";
import { assetUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Garden Notes for Armadale & the Perth Hills | Nicky's Gardening",
  description:
    "Practical garden advice for Armadale homes — spring checklists, retic tips, native plants, end-of-lease tidy-ups, and what to expect from a local, women-owned gardener.",
  openGraph: {
    title: "Garden Notes for Armadale & the Perth Hills | Nicky's Gardening",
    description:
      "Practical garden advice for Armadale homes — spring checklists, retic tips, native plants, end-of-lease tidy-ups, and what to expect from a local, women-owned gardener.",
    images: [assetUrl("/assets/hero-poster.jpg")],
  },
};

export default function BlogIndexPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:py-32 lg:px-8 lg:py-40">
          <p
            className="hero-reveal font-display text-lg italic text-blush-300"
            style={{ "--d": "80ms" } as CSSProperties}
          >
            From the garden
          </p>
          <h1
            className="hero-reveal mt-3 max-w-4xl font-display text-4xl font-medium tracking-tight text-cream sm:text-5xl lg:text-6xl"
            style={{ "--d": "120ms" } as CSSProperties}
          >
            Garden Notes
          </h1>
          <p
            className="hero-reveal mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg"
            style={{ "--d": "220ms" } as CSSProperties}
          >
            Seasonal tips, native-plant know-how and honest advice for gardens around Armadale,
            Byford and the Perth Hills — plus a little about life as a local gardener.
          </p>
        </div>
      </section>

      <section className="petal-gradient py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <p className="font-display text-lg italic text-accent">Notes &amp; know-how</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Latest notes from Nicky
            </h2>
          </div>

          <div className="mt-12 grid gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                data-reveal
                className="group grid overflow-hidden rounded-[2rem] border border-ink/5 bg-white opacity-0 translate-y-8 shadow-sm transition-all duration-700 ease-out hover:shadow-card lg:grid-cols-[1.1fr_0.9fr]"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden bg-mist lg:aspect-auto lg:h-full"
                >
                  <img
                    src={assetUrl(post.heroImage)}
                    alt={post.heroAlt}
                    width="1400"
                    height="1050"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </Link>

                <div className="flex flex-col justify-center p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-dark">
                    Garden notes · {post.readTime}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl">
                    <Link href={`/blog/${post.slug}`} className="transition hover:text-accent-dark">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-4 text-[15px] leading-7 text-slate-600">{post.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <time dateTime={post.date} className="text-xs text-slate-500">
                      {post.dateLabel}
                    </time>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-accent-dark transition hover:text-accent"
                    >
                      Read the note
                      <svg
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        <use href="#icon-arrow" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gradient py-24 text-white sm:py-28">
        <div
          data-reveal
          className="mx-auto max-w-3xl px-5 text-center opacity-0 translate-y-8 transition-all duration-700 ease-out"
        >
          <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Have a garden question?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/70">
            Ask Nicky — she loves talking through garden plans, and quotes are always free.
          </p>
          <Link
            href="/contact#contact-form"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold text-white transition hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-300"
          >
            Say hello
            <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-arrow" /></svg>
          </Link>
        </div>
      </section>
    </>
  );
}
