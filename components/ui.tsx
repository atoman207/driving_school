import Link from "next/link";
import type { ReactNode } from "react";

/* -------------------------------------------------------------------------
   Section heading — Japanese title over a small English label, the pattern
   used across Japanese driving-school sites.
   ------------------------------------------------------------------------- */
/**
 * ikku-kds puts a large English label above a smaller Japanese subtitle with a
 * short centred rule beneath it. Sizes come from .h2-title / .h2-subtitle.
 */
export function SectionHeading({
  en,
  jp,
  lead,
  align = "center",
  tone = "dark",
}: {
  en: string;
  jp: ReactNode;
  lead?: ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "light";
}) {
  const centered = align === "center";
  return (
    <div
      data-reveal
      className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      <p
        className={[
          "h2-title font-[var(--font-en)] font-semibold tracking-[0.02em]",
          tone === "dark" ? "text-ink-900" : "text-white",
        ].join(" ")}
      >
        {en}
      </p>
      <h2
        className={[
          "h2-subtitle jp-wrap font-bold",
          centered ? "" : "is-left",
          tone === "dark" ? "text-ink-900" : "text-white",
        ].join(" ")}
      >
        {jp}
      </h2>
      {lead && (
        <p
          className={[
            // Long Japanese paragraphs read badly centred at narrow widths,
            // so the lead stays left-aligned until there is room for it.
            "jp-wrap t-md mt-2 text-left leading-[2.1]",
            centered ? "sm:text-center" : "",
            tone === "dark" ? "text-ink-700" : "text-teal-50/85",
          ].join(" ")}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------
   Arrow used inside every CTA; slides on hover.
   ------------------------------------------------------------------------- */
function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1.5 ${className}`}
    >
      <path
        d="M3 10h13M11 5l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "accent" | "ghost" | "outline";
  size?: "md" | "lg";
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
}: BtnProps) {
  const base =
    "sheen group inline-flex items-center justify-center gap-3 rounded-full font-bold tracking-wide transition-[transform,box-shadow,background-color,color] duration-400 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500";

  const sizes = {
    md: "px-7 py-3.5 text-[0.9rem]",
    lg: "px-9 py-4.5 text-[0.98rem]",
  };

  const variants = {
    primary:
      "bg-teal-600 text-white shadow-[0_14px_30px_-12px_rgba(0,137,163,.75)] hover:bg-teal-700 hover:shadow-[0_20px_38px_-12px_rgba(0,137,163,.85)]",
    accent:
      "bg-orange-500 text-white shadow-[0_14px_30px_-12px_rgba(226,104,11,.8)] hover:bg-orange-600 hover:shadow-[0_20px_38px_-12px_rgba(226,104,11,.9)]",
    ghost:
      "bg-white text-teal-800 shadow-[0_10px_28px_-14px_rgba(12,59,69,.5)] hover:bg-teal-50",
    outline:
      "border-2 border-teal-600/35 bg-white/70 text-teal-800 backdrop-blur hover:border-teal-600 hover:bg-white",
  };

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      <Arrow className="relative z-10" />
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/* Small inline "詳しくはこちら" style link */
export function TextLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const cls =
    "group inline-flex items-center gap-2 text-[0.86rem] font-bold text-teal-700 transition-colors hover:text-orange-600";
  const inner = (
    <>
      {children}
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-600/10 transition-colors duration-400 group-hover:bg-orange-500 group-hover:text-white">
        <Arrow />
      </span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
