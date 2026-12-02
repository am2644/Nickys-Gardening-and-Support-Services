import Link from "next/link";
import Logo from "@/components/site/Logo";
import {
  ADDRESS,
  EMAIL_DISPLAY,
  EMAIL_MAILTO,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  LINKEDIN_LABEL,
  LINKEDIN_URL,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREA,
} from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-gradient bg-night text-white/60">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-32 md:py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <Link href="/" aria-label="Nicky's Gardening and Support Services home">
              <Logo size="md" tone="light" />
            </Link>
            <p className="mt-5 text-[10px] uppercase tracking-[0.28em] text-white/40">
              Armadale, Western Australia
            </p>
            <p className="mt-4 max-w-xs text-sm leading-6">
              Lawn mowing, garden care, makeovers and clean-ups — plus friendly support services.
              Women-owned, LGBTQ+ friendly and proudly local.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <span className="flex gap-0.5 text-blush-300" role="img" aria-label="5 out of 5 stars">
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
              </span>
              <span className="text-xs font-medium text-white/50">
                {GOOGLE_RATING} on Google · {GOOGLE_REVIEW_COUNT} reviews
              </span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-[0.14em]">
              <span className="rounded-full border border-blush-300/40 px-3 py-1.5 text-blush-300">
                Women-owned
              </span>
              <span className="rounded-full border border-sage/40 px-3 py-1.5 text-sage">
                LGBTQ+ friendly
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Explore</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Services</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/services#garden-care" className="transition hover:text-white">
                  Lawn mowing &amp; garden care
                </Link>
              </li>
              <li>
                <Link href="/services#makeovers" className="transition hover:text-white">
                  Garden makeovers &amp; planting
                </Link>
              </li>
              <li>
                <Link href="/services#cleanups" className="transition hover:text-white">
                  Clean-ups &amp; clearances
                </Link>
              </li>
              <li>
                <Link href="/services#support" className="transition hover:text-white">
                  Support services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={PHONE_HREF} className="flex items-center gap-3 transition hover:text-white">
                  <svg className="h-4 w-4 shrink-0 text-blush-300" aria-hidden="true"><use href="#icon-phone" /></svg>
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={EMAIL_MAILTO} className="flex items-start gap-3 transition hover:text-white">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-blush-300" aria-hidden="true"><use href="#icon-mail" /></svg>
                  <span className="break-all">{EMAIL_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition hover:text-white"
                >
                  <svg className="h-4 w-4 shrink-0 text-blush-300" aria-hidden="true"><use href="#icon-linkedin" /></svg>
                  {LINKEDIN_LABEL}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-blush-300" aria-hidden="true"><use href="#icon-pin" /></svg>
                {ADDRESS}
              </li>
              <li className="flex items-start gap-3">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-blush-300" aria-hidden="true"><use href="#icon-check" /></svg>
                {SERVICE_AREA}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Nickys Gardening and Support Services. All rights reserved.</p>
          <p>Proudly women-owned · Serving Armadale, Byford &amp; the Perth Hills.</p>
        </div>
      </div>
    </footer>
  );
}
