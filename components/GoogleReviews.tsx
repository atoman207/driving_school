"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "./ui";

const MAPS_URL =
  "https://www.google.com/maps/place/%E9%B3%A5%E5%8F%96%E7%9C%8C%E6%9D%B1%E9%83%A8%E8%87%AA%E5%8B%95%E8%BB%8A%E5%AD%A6%E6%A0%A1/@35.5189137,134.2207589,17z/data=!4m8!3m7!1s0x35558fa648fda16f:0x1e2582caecf80a4!8m2!3d35.5189137!4d134.2207589!9m1!1b1!16s%2Fg%2F1ts2y39d?entry=ttu";

const REVIEWS = [
  {
    name: "まめ大福",
    ago: "1か月前",
    rating: 5,
    text: "送迎バスのおかげで遅い時間でも安心して通学できました。",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocIKip7gquxU48AnNheuEW2450zxV2M-T5pCrX7N11YzO0wAUzY=w80-h80-c-rp-mo-br100",
  },
  {
    name: "田中らいち",
    ago: "1か月前",
    rating: 5,
    text: "アイスが安い！",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocKKyhOmLCh1w1DI0Jb5L5zYdRcXLBFvET_87yluVx2JDIZwrA=w80-h80-c-rp-mo-br100",
  },
  {
    name: "銘",
    ago: "2か月前",
    rating: 5,
    text: "老师们都亲切有耐心，餐食美味，酒店安静整洁，两周顺利拿到驾照，感恩！",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjWUeWrwVrLHkuu_LPav5Z1WIkK1vg5f7a_1iOSGjDI2uuzsQtw=w80-h80-c-rp-mo-br100",
  },
  {
    name: "すず",
    ago: "4か月前",
    rating: 5,
    text: "分からないこと困ったことも丁寧に伝えてくれるし教習でも丁寧に教えてもらい色々と助かりました。",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjUBAJxWpHQQRxPAIlOkPOLsFAO5ic1j1UlXVJDyK7Y7SfbOKEve=w80-h80-c-rp-mo-br100",
  },
  {
    name: "MAENOMERI",
    ago: "4か月前",
    rating: 4,
    text: "スタッフの対応素晴らしい👍",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjWpOpV9UO9EAZRMdHCPYnFHfaXlLrteT-7HoBhfO6Q_3wnZfRg=w80-h80-c-rp-mo-ba12-br100",
  },
  {
    name: "黎璃",
    ago: "4か月前",
    rating: 5,
    text: "優しい先生がたくさんあり、安全運転ができました。砂丘も行けて嬉しかったです。",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocJg_KvigonkOS4AMVtEPSYO4GhZMhxKqAMIGB4iuI33Y8_qag=w80-h80-c-rp-mo-br100",
  },
  {
    name: "中田光雄",
    ago: "4か月前",
    rating: 5,
    text: "全部最高でした👍",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocJnum8kgyZG4UPTgpMBHBR_q7UBQANiKs8pYmmCf3ZU0srd5A=w80-h80-c-rp-mo-br100",
  },
];

const AUTOPLAY_MS = 6000;

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating}つ星`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`h-4 w-4 ${i < rating ? "text-sun-500" : "text-ink-300"}`}
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M10 1.5l2.35 4.76 5.25.76-3.8 3.7.9 5.23L10 13.9l-4.7 2.47.9-5.23-3.8-3.7 5.25-.76L10 1.5z"
          />
        </svg>
      ))}
      <span className="ml-1 grid h-4 w-4 place-items-center rounded-full bg-blue-500 text-white">
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
          <path
            d="M2.5 6.2 4.8 8.5 9.5 3.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </span>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-label="Google">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function GoogleReviews() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const update = () => setPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, REVIEWS.length - perView);

  const next = useCallback(() => {
    setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [next]);

  return (
    <section className="relative overflow-hidden bg-[#e8f0f7] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Header */}
        <div data-reveal className="relative mx-auto max-w-3xl text-center">
          <small className="absolute right-0 top-0 text-[0.72rem] text-ink-500 sm:right-4">
            ※2026年5月現在
          </small>
          <h2 className="text-[1.65rem] font-black leading-[1.5] text-plum-500 sm:text-[2rem] lg:text-[2.35rem]">
            Google口コミで
            <br className="sm:hidden" />
            <span className="mx-1.5 inline-block rounded-md bg-sun-500 px-3 py-0.5 text-[1.1em] text-white">
              星 4.3
            </span>
            を
            <br className="sm:hidden" />
            獲得しています
          </h2>
          <p className="jp-wrap mt-8 text-[0.9rem] leading-[2.05] text-ink-700 sm:text-[0.95rem]">
            鳥取県東部自動車学校では皆様からのご意見・ご感想を大切にし、投稿していただいたクチコミ一つ一つに真摯に向き合っています。
            <br />
            多くの高い評価をいただいていることを励みに、「通うたび、好きになる教習所」であり続けられるよう、日々サービスの向上に努めています。
          </p>
        </div>

        {/* Carousel */}
        <div data-reveal className="relative mt-14">
          <button
            type="button"
            onClick={prev}
            aria-label="前のレビュー"
            className="absolute -left-1 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-teal-600 shadow-[var(--shadow-card)] transition-transform hover:scale-105 lg:-left-5"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
              <path
                d="M12 4 6 10l6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="overflow-hidden px-8 lg:px-4">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
              style={{ transform: `translateX(-${index * (100 / perView)}%)` }}
            >
              {REVIEWS.map((review) => (
                <div
                  key={review.name}
                  className="w-full shrink-0 px-2 sm:w-1/2 lg:w-1/3"
                >
                  <article className="flex h-full flex-col rounded-2xl bg-white p-5 shadow-[var(--shadow-card)]">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={review.avatar}
                          alt=""
                          width={44}
                          height={44}
                          className="h-11 w-11 shrink-0 rounded-full object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-[0.9rem] font-bold text-ink-900">
                            {review.name}
                          </p>
                          <p className="text-[0.75rem] text-ink-500">{review.ago}</p>
                        </div>
                      </div>
                      <GoogleIcon />
                    </div>
                    <div className="mt-3">
                      <Stars rating={review.rating} />
                    </div>
                    <p className="jp-wrap mt-3 flex-1 text-[0.86rem] leading-[1.85] text-ink-700">
                      {review.text}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="次のレビュー"
            className="absolute -right-1 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-teal-600 shadow-[var(--shadow-card)] transition-transform hover:scale-105 lg:-right-5"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
              <path
                d="M8 4l6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div data-reveal className="mt-12 flex justify-center">
          <Button href={MAPS_URL} external size="lg">
            google mapで口コミを見る
          </Button>
        </div>
      </div>
    </section>
  );
}
