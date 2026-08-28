"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

/**
 * The six slides carried by tds.ac.jp's own homepage slider, in the same order.
 * Each is a finished 1700x600 banner with its copy baked into the artwork, so
 * they are shown whole at their native aspect ratio — never cropped, and with
 * nothing overlaid on top of them.
 */
const SLIDES = [
  {
    src: "/images/202607_slider_pc-1700x600.jpg",
    alt: "通うたび、好きになる教習所 鳥取県東部自動車学校",
  },
  {
    src: "/images/hisum2026_pc.jpg",
    alt: "学生＆普通車限定 この夏、短期集中で免許を取るなら東部がおすすめ",
  },
  {
    src: "/images/20251024_slider_bus.jpg",
    alt: "無料送迎スクールバス 13路線80便を毎日運行中",
  },
  {
    src: "/images/slider_pc_20220506campaign.jpg",
    alt: "通学生用 オンライン学科教習のご案内",
  },
  {
    src: "/images/slider_pc_20221019campaign-1.jpg",
    alt: "鳥取県東部自動車学校 キャンペーンのご案内",
  },
  {
    src: "/images/tottori_slide02.jpg",
    alt: "女性に嬉しいおススメポイント 女性専用自習室・休憩室",
  },
];

const INTERVAL = 5500;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (n: number) => setIndex(((n % SLIDES.length) + SLIDES.length) % SLIDES.length),
    []
  );

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % SLIDES.length),
      INTERVAL
    );
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section className="relative bg-white pt-[72px] lg:pt-[86px]">
      <div
        className="relative mx-auto w-full max-w-[1700px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Native 1700x600 ratio keeps every banner's baked-in text intact. */}
        <div className="relative aspect-[1700/600] w-full overflow-hidden bg-teal-50">
          {SLIDES.map((slide, i) => (
            <div
              key={slide.src}
              aria-hidden={i !== index}
              className={[
                "absolute inset-0 transition-opacity duration-[1100ms] ease-[cubic-bezier(.4,0,.2,1)]",
                i === index ? "opacity-100" : "opacity-0",
              ].join(" ")}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                quality={90}
                className="object-contain"
              />
            </div>
          ))}

          {/* Prev / next */}
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="前のスライド"
            className="group absolute left-2 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/75 text-teal-800 shadow transition hover:bg-white sm:left-5 sm:h-12 sm:w-12"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true">
              <path d="M12.5 4L6.5 10l6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="次のスライド"
            className="group absolute right-2 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/75 text-teal-800 shadow transition hover:bg-white sm:right-5 sm:h-12 sm:w-12"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true">
              <path d="M7.5 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 sm:bottom-5 sm:gap-2.5">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`スライド ${i + 1} を表示`}
              aria-current={i === index}
              className={[
                "rounded-full transition-all duration-400",
                i === index
                  ? "h-2.5 w-7 bg-sun-500 sm:h-3 sm:w-9"
                  : "h-2.5 w-2.5 bg-white/80 ring-1 ring-teal-900/20 hover:bg-white sm:h-3 sm:w-3",
              ].join(" ")}
            />
          ))}
        </div>
      </div>

      {/* Yellow tagline bar, as on ikku-kds below its hero. It carries the page's
          only h1: the slides are finished artwork, so there is no headline text
          in the hero itself for a heading to sit on. */}
      <div className="bg-sun-500">
        <h1 className="jp-wrap t-md mx-auto max-w-[1200px] px-5 py-3 text-center font-bold text-teal-900">
          通学・合宿免許の教習所　鳥取県東部自動車学校
        </h1>
      </div>
    </section>
  );
}
