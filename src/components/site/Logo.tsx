type LogoProps = {
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const EMBLEM_SIZES = {
  sm: "h-10 w-10",
  md: "h-10 w-10 sm:h-14 sm:w-14",
  lg: "h-20 w-20 sm:h-24 sm:w-24",
} as const;

const NAME_SIZES = {
  sm: "text-xl",
  md: "text-xl sm:text-[1.7rem]",
  lg: "text-4xl sm:text-5xl",
} as const;

const SUB_SIZES = {
  sm: "text-[6.5px] tracking-[0.28em]",
  md: "hidden text-[7.5px] tracking-[0.3em] whitespace-nowrap sm:block sm:text-[8px]",
  lg: "text-[9px] tracking-[0.34em] whitespace-nowrap sm:text-[10px]",
} as const;

export function Emblem({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <clipPath id="nicky-badge-clip">
          <circle cx="60" cy="60" r="55" />
        </clipPath>
      </defs>
      <circle cx="60" cy="60" r="55" fill="#FBF3EA" />
      <g clipPath="url(#nicky-badge-clip)">
        <circle cx="100" cy="16" r="30" fill="#F6DCD7" />
        <circle cx="14" cy="108" r="36" fill="#E4ECDD" />
        <path d="M12 114c-1-17 11-30 28-32 0 18-12 29-28 32Z" fill="#9DB598" />
        <path d="M106 118c1-16-10-28-25-31 0 17 10 28 25 31Z" fill="#88A582" />
        <ellipse cx="60" cy="64" rx="26.5" ry="25" fill="#E3B764" />
        <path d="M34 52c-3 9-3 18 1 26 3.5-3 5-8.5 4.5-14-2.5-4-3.5-8-5.5-12Z" fill="#E3B764" />
        <path d="M86 52c3 9 3 18-1 26-3.5-3-5-8.5-4.5-14 2.5-4 3.5-8 5.5-12Z" fill="#E3B764" />
        <ellipse cx="60" cy="61" rx="20.5" ry="19.5" fill="#F7D8C1" />
        <path d="M30 122c2-17 15-28 30-28s28 11 30 28Z" fill="#7F9E7C" />
        <path d="M50 91c2.5 6 6.5 9 10 9s7.5-3 10-9l-3.5 21h-13Z" fill="#FBF3EA" />
        <path d="M47 94l6 4M73 94l-6 4" stroke="#5F7D5D" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="60" cy="104" r="2.3" fill="#C96F83" />
        <path d="M18 47c7-3 14 2 15 9-8 2-14-2-15-9Z" fill="#88A582" opacity=".9" />
        <path d="M102 55c-7-3-14 2-15 9 8 2 14-2 15-9Z" fill="#9DB598" opacity=".9" />
        <ellipse cx="60" cy="46" rx="31.5" ry="8.8" fill="#F1D597" stroke="#DCB76B" strokeWidth="1.3" />
        <path d="M42 46c0-17 36-17 36 0Z" fill="#F1D597" stroke="#DCB76B" strokeWidth="1.3" />
        <path
          d="M44.5 37.5c3.6 2.6 9 4.1 15.5 4.1s11.9-1.5 15.5-4.1c.8.8 1.2 1.8 1.2 2.9 0 3.4-7.5 6.1-16.7 6.1s-16.7-2.7-16.7-6.1c0-1.1.4-2.1 1.2-2.9Z"
          fill="#C96F83"
        />
        <g transform="translate(35 37)">
          <circle cx="0" cy="-4.6" r="2.6" fill="#FFF8EF" />
          <circle cx="4.4" cy="-1.4" r="2.6" fill="#FFF8EF" />
          <circle cx="2.7" cy="3.8" r="2.6" fill="#FFF8EF" />
          <circle cx="-2.7" cy="3.8" r="2.6" fill="#FFF8EF" />
          <circle cx="-4.4" cy="-1.4" r="2.6" fill="#FFF8EF" />
          <circle cx="0" cy="0" r="2.5" fill="#E3A32F" />
        </g>
        <path d="M50.5 60.5q2.2-2.8 4.4 0" stroke="#4A3A32" strokeWidth="1.9" fill="none" strokeLinecap="round" />
        <path d="M65.1 60.5q2.2-2.8 4.4 0" stroke="#4A3A32" strokeWidth="1.9" fill="none" strokeLinecap="round" />
        <path d="M48.6 57.3l-1.8-1.4M71.4 57.3l1.8-1.4" stroke="#4A3A32" strokeWidth="1.4" strokeLinecap="round" />
        <ellipse cx="47.6" cy="67" rx="3.5" ry="2.1" fill="#EFA6A0" opacity=".6" />
        <ellipse cx="72.4" cy="67" rx="3.5" ry="2.1" fill="#EFA6A0" opacity=".6" />
        <path d="M60 62.5v2.4" stroke="#D9A383" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M53.5 70q6.5 5.6 13 0" stroke="#B4574F" strokeWidth="1.9" fill="none" strokeLinecap="round" />
        <g transform="translate(88 88)">
          <circle cx="0" cy="-3.2" r="2" fill="#FFF8EF" />
          <circle cx="3" cy="-1.1" r="2" fill="#FFF8EF" />
          <circle cx="1.9" cy="2.6" r="2" fill="#FFF8EF" />
          <circle cx="-1.9" cy="2.6" r="2" fill="#FFF8EF" />
          <circle cx="-3" cy="-1.1" r="2" fill="#FFF8EF" />
          <circle cx="0" cy="0" r="1.8" fill="#E3A32F" />
        </g>
      </g>
      <circle cx="60" cy="60" r="55" fill="none" stroke="#C96F83" strokeWidth="2.6" />
    </svg>
  );
}

export default function Logo({ tone = "light", size = "md", className = "" }: LogoProps) {
  const nameColor = tone === "light" ? "text-cream" : "text-ink";
  const subColor = tone === "light" ? "text-blush-300" : "text-accent";

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <Emblem className={`${EMBLEM_SIZES[size]} shrink-0`} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display italic font-semibold tracking-tight ${NAME_SIZES[size]} ${nameColor}`}
        >
          Nicky&apos;s
        </span>
        <span className={`mt-1.5 font-semibold uppercase ${SUB_SIZES[size]} ${subColor}`}>
          Gardening &amp; Support Services
        </span>
      </span>
    </span>
  );
}
