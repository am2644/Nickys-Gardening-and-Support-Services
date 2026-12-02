export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetUrl(path: string) {
  if (!path || !path.startsWith("/")) return path;
  if (BASE_PATH && path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}

export const BUSINESS_NAME = "Nickys Gardening and Support Services";
export const OWNER_NAME = "Nicole (Nicky) Schwabe";

export const PHONE_DISPLAY = "+61 497 660 768";
export const PHONE_HREF = "tel:+61497660768";
export const EMAIL_DISPLAY = "nickysgardeningandsupport@gmail.com";
export const EMAIL_MAILTO = "mailto:nickysgardeningandsupport@gmail.com";
export const LINKEDIN_URL = "https://au.linkedin.com/in/nicole-schwabe-b17873211";
export const LINKEDIN_LABEL = "Nicole Schwabe on LinkedIn";
export const ADDRESS = "Challis Rd, Armadale WA 6112";
export const SERVICE_AREA =
  "Armadale, Byford, Mount Richon, Thornlie, Huntingdale & Perth's south-east";
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=Nickys+Gardening+and+Support+Services+Armadale+WA";
export const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Nickys+Gardening+and+Support+Services,+Challis+Rd,+Armadale+WA+6112&z=11&hl=en&output=embed";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Our Work" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const SERVICE_OPTIONS = [
  { value: "mowing", label: "Lawn mowing, edging & upkeep" },
  { value: "maintenance", label: "Garden maintenance & hand weeding" },
  { value: "hedging", label: "Hedging, pruning & tree work" },
  { value: "makeover", label: "Garden makeover & new planting" },
  { value: "mulching", label: "Mulching & garden bed care" },
  { value: "cleanup", label: "One-off clean-up / end of lease tidy" },
  { value: "pressure", label: "Pressure cleaning" },
  { value: "support", label: "Support services (community, shopping, individualised)" },
  { value: "other", label: "Multiple jobs / not sure yet" },
] as const;

export const SERVICE_LABELS: Record<string, string> = Object.fromEntries(
  SERVICE_OPTIONS.map((option) => [option.value, option.label]),
);

export const PORTFOLIO_CATEGORIES = ["maintenance", "makeovers", "cleanups"] as const;

export const PORTFOLIO_CATEGORY_LABELS: Record<string, string> = {
  maintenance: "Lawn & Garden Care",
  makeovers: "Garden Makeovers",
  cleanups: "Clean-ups & Clearances",
};

export const PROJECT_ASPECTS: Record<string, string> = {
  "/assets/work/mowing-edging.jpg": "aspect-square",
  "/assets/work/garden-maintenance-thornlie.jpg": "aspect-square",
  "/assets/work/whipper-snipping-weeds.jpg": "aspect-square",
  "/assets/work/tree-lopping-leeming.jpg": "aspect-square",
  "/assets/work/garden-setup-armadale.jpg": "aspect-square",
  "/assets/work/native-garden-maddington.jpg": "aspect-[2/1]",
  "/assets/work/end-of-lease-clean.jpg": "aspect-square",
  "/assets/work/footpath-hedging.jpg": "aspect-square",
  "/assets/work/pressure-cleaning.jpg": "aspect-square",
  "/assets/work/trimming-pruning.jpg": "aspect-square",
  "/assets/work/courtyard-garden-mulch.jpg": "aspect-[2/1]",
  "/assets/work/side-passage-clearance.jpg": "aspect-square",
};

export const GOOGLE_RATING = "5.0";
export const GOOGLE_REVIEW_COUNT = 26;
