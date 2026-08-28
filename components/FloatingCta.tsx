"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const RAIL = [
  {
    href: "https://tds.ac.jp/application/",
    label: "入校申込",
    bg: "bg-[#00a0bb] hover:opacity-80",
    text: "text-white",
    icon: "/images/menuicon_w01.png",
    iconAlt: "入校申込",
  },
  {
    href: "https://tds.ac.jp/request_select/",
    label: "資料請求",
    bg: "bg-[#6bb937] hover:opacity-80",
    text: "text-white",
    icon: "/images/menuicon_w02.png",
    iconAlt: "資料請求",
  },
  {
    href: "tel:0857227207",
    label: "0857-22-7207",
    bg: "bg-[#80ccff] hover:opacity-80",
    text: "text-white",
    icon: "/images/menuicon_w03.png",
    iconAlt: "電話番号 0857-22-7207",
  },
  {
    href: "https://tds.ac.jp/news/",
    label: "お知らせ",
    bg: "bg-[#ffbb00] hover:opacity-80",
    text: "text-ink-900",
    icon: "/images/menuicon_w04.png",
    iconAlt: "お知らせ",
  },
] as const;

/**
 * Desktop: vertical rail on the right edge — matches tds.ac.jp `.side_w`.
 * Mobile: fixed action bar at the bottom with the same four links.
 */
export default function FloatingCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ---------------- Desktop rail ---------------- */}
      <div
        className={[
          "fixed right-0 top-[65px] z-40 hidden w-[60px] flex-col gap-2.5 transition-all duration-600 ease-[cubic-bezier(.16,1,.3,1)] lg:flex",
          show ? "translate-x-0 opacity-100" : "translate-x-full opacity-0",
        ].join(" ")}
      >
        {RAIL.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={[
              "flex w-full flex-col items-center gap-2 border-b-2 border-[#ccc] py-4 transition-all duration-300",
              item.bg,
              item.text,
            ].join(" ")}
          >
            <Image
              src={item.icon}
              alt={item.iconAlt}
              width={24}
              height={24}
              className="h-6 w-6 object-contain"
            />
            <span
              className="text-[1.05rem] font-bold tracking-[0.12em]"
              style={{ writingMode: "vertical-rl" }}
            >
              {item.label}
            </span>
          </a>
        ))}
      </div>

      {/* ---------------- Back to top ---------------- */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="ページ上部へ戻る"
        className={[
          "fixed bottom-24 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-white text-teal-700 shadow-[var(--shadow-card)] ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:bg-teal-600 hover:text-white lg:bottom-8 lg:right-[4.75rem]",
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        ].join(" ")}
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <path
            d="M10 16V5M5 10l5-5 5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* ---------------- Mobile bar ---------------- */}
      <div
        className={[
          "fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 gap-px border-t border-line bg-line/60 shadow-[0_-8px_28px_-14px_rgba(12,59,69,.4)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:hidden",
          show ? "translate-y-0" : "translate-y-full",
        ].join(" ")}
      >
        {RAIL.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={[
              "flex flex-col items-center justify-center gap-1 py-2.5",
              item.bg.replace("hover:opacity-80", ""),
              item.text,
            ].join(" ")}
          >
            <Image
              src={item.icon}
              alt=""
              width={22}
              height={22}
              className="h-[22px] w-[22px] object-contain"
            />
            <span className="text-[0.58rem] font-bold leading-tight">
              {item.label === "0857-22-7207" ? "電話" : item.label}
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
