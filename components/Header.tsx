"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV = [
  { label: "学校案内", en: "About", href: "#about" },
  { label: "選ばれる理由", en: "Reason", href: "#reason" },
  { label: "3つのプラン", en: "Plan", href: "#plan" },
  { label: "免許一覧", en: "License", href: "#license" },
  { label: "通学/合宿", en: "Course", href: "#course" },
  { label: "施設紹介", en: "Facility", href: "#facility" },
  { label: "免許Column", en: "Column", href: "#column" },
  { label: "アクセス", en: "Access", href: "#access" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
          scrolled
            ? "bg-white/92 shadow-[0_1px_0_rgba(227,222,209,1),0_14px_34px_-24px_rgba(12,59,69,.5)] backdrop-blur-xl"
            : "bg-white shadow-[0_1px_0_rgba(227,222,209,1)]",
        ].join(" ")}
      >
        <div className="mx-auto flex max-w-[1400px] items-center gap-6 px-5 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className={[
              "flex shrink-0 items-center transition-all duration-500",
              scrolled ? "py-3" : "py-5",
            ].join(" ")}
          >
            <Image
              src="/images/logo.png"
              alt="自動車教習・合宿免許なら 鳥取県東部自動車学校"
              width={310}
              height={59}
              priority
              className={[
                "h-auto w-auto max-w-[170px] object-contain transition-all duration-500 sm:max-w-[190px]",
  
              ].join(" ")}
            />
          </Link>

          <div className="flex-1" />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 xl:flex">
            {NAV.slice(0, 6).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={[
                  "group relative rounded-lg px-3 py-2 text-[0.83rem] font-bold transition-colors duration-300",
                  scrolled
                    ? "text-ink-700 hover:text-teal-700"
                    : "text-ink-700 hover:text-teal-700",
                ].join(" ")}
              >
                {item.label}
                <span
                  className={[
                    "absolute inset-x-3 bottom-1 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-400 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100",
                    scrolled ? "bg-teal-500" : "bg-teal-500",
                  ].join(" ")}
                />
              </a>
            ))}
          </nav>

          {/* Phone + CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="tel:0857-22-7207"
              className={[
                "text-right leading-tight transition-colors duration-500",
                scrolled ? "text-ink-900" : "text-ink-900",
              ].join(" ")}
            >
              <span
                className={[
                  "block font-[var(--font-en)] text-[0.55rem] tracking-[0.24em]",
                  scrolled ? "text-ink-500" : "text-ink-500",
                ].join(" ")}
              >
                TEL 8:40-19:00
              </span>
              <span className="block font-[var(--font-en)] text-[1.12rem] font-semibold tracking-tight">
                0857-22-7207
              </span>
            </a>
            <a
              href="#apply"
              className="sheen group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-orange-500 px-6 py-3 text-[0.85rem] font-bold text-white shadow-[0_12px_26px_-12px_rgba(226,104,11,.9)] transition-all duration-400 hover:-translate-y-0.5 hover:bg-orange-600"
            >
              <span className="relative z-10">入校申込み</span>
              <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className="relative z-10 h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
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
            </a>
          </div>

          {/* Burger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="メニューを開く"
            className={[
              "grid h-11 w-11 shrink-0 place-items-center gap-[5px] rounded-xl transition-colors duration-500 xl:hidden",
              scrolled
                ? "bg-teal-600 text-white"
                : "bg-teal-600 text-white",
            ].join(" ")}
          >
            <span className="block h-[2px] w-5 rounded bg-current" />
            <span className="block h-[2px] w-5 rounded bg-current" />
            <span className="block h-[2px] w-5 rounded bg-current" />
          </button>
        </div>
      </header>

      {/* ---------------- Drawer ---------------- */}
      <div
        className={[
          "fixed inset-0 z-[60] xl:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        ].join(" ")}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={[
            "absolute inset-0 bg-ink-900/55 backdrop-blur-sm transition-opacity duration-500",
            open ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
        <nav
          className={[
            "absolute right-0 top-0 flex h-full w-[min(88vw,26rem)] flex-col bg-paper shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
            open ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
        >
          <div className="flex items-center justify-between border-b border-line px-6 py-5">
            <span className="font-[var(--font-en)] text-[0.62rem] tracking-[0.34em] text-teal-600">
              MENU
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="メニューを閉じる"
              className="grid h-10 w-10 place-items-center rounded-full bg-ink-900 text-white transition-transform duration-300 hover:rotate-90"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M5 5l10 10M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5">
            {NAV.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }}
                className={[
                  "group flex items-baseline gap-4 border-b border-line/70 py-4 transition-all duration-500",
                  open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0",
                ].join(" ")}
              >
                <span className="font-[var(--font-en)] text-[0.62rem] tracking-[0.24em] text-teal-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span className="block text-[1.02rem] font-bold text-ink-900 transition-colors group-hover:text-teal-700">
                    {item.label}
                  </span>
                  <span className="block font-[var(--font-en)] text-[0.6rem] tracking-[0.2em] text-ink-300">
                    {item.en}
                  </span>
                </span>
                <svg
                  viewBox="0 0 20 20"
                  className="h-3.5 w-3.5 text-teal-500 transition-transform duration-400 group-hover:translate-x-1"
                  aria-hidden="true"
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
              </a>
            ))}
          </div>

          <div className="space-y-3 border-t border-line bg-paper-warm px-6 py-6">
            <a
              href="#apply"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 py-4 text-[0.92rem] font-bold text-white"
            >
              入校のお申し込み
            </a>
            <a
              href="tel:0857-22-7207"
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-teal-600/30 bg-white py-3.5 font-[var(--font-en)] text-[1.05rem] font-semibold text-teal-800"
            >
              0857-22-7207
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
