import Image from "next/image";

/** Live posts from tds.ac.jp's news feed. */
const POSTS = [
  {
    date: "2026/07/01",
    cat: "キャンペーン",
    title: "【学生＆普通車限定】2026年 夏スピードプラン_受付中",
    img: "/images/hisum2026_pc.jpg",
    href: "https://tds.ac.jp/2026/07/01/5540/",
  },
  {
    date: "2026/07/01",
    cat: "キャンペーン",
    title: "2026年 夏の学生プラン（通常プラン）",
    img: "/images/image_hutsu_ryokin.jpg",
    href: "https://tds.ac.jp/2026/07/01/5610/",
  },
  {
    date: "2026/07/01",
    cat: "お知らせ",
    title: "送迎用時刻表の一部変更について（駅南広域線）",
    img: "/images/20251024_slider_bus.jpg",
    href: "https://tds.ac.jp/2026/07/01/5633/",
  },
  {
    date: "2026/05/22",
    cat: "お知らせ",
    title: "オンライン学科教習を実施しています",
    img: "/images/slider_pc_20220506campaign.jpg",
    href: "https://tds.ac.jp/2026/05/22/5540/",
  },
];

export default function News() {
  return (
    <section id="news" className="bg-sun-500 py-14 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-5">
        <div data-reveal className="text-center">
          <p className="h2-title font-[var(--font-en)] font-semibold text-teal-900">
            News
          </p>
          <h2 className="h2-subtitle font-bold text-teal-900 [&::after]:bg-teal-900">
            お知らせ
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POSTS.map((post, i) => (
            <article
              key={post.title}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              className="group overflow-hidden rounded-xl bg-[#fdf7c8] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5"
            >
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-white">
                  <Image
                    src={post.img}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                  />
                </div>

                <div className="p-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <time className="font-[var(--font-en)] t-sm font-semibold text-ink-700">
                      {post.date}
                    </time>
                    <span className="rounded bg-sun-500 px-3 py-1 t-sm font-bold text-teal-900">
                      {post.cat}
                    </span>
                  </div>
                  <h3 className="jp-wrap mt-2.5 font-bold text-ink-900 decoration-teal-700/40 decoration-2 underline-offset-4 group-hover:underline">
                    {post.title}
                  </h3>
                </div>
              </a>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-9 text-center">
          <a
            href="https://tds.ac.jp/news/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-teal-900 px-9 py-3.5 t-md font-bold text-white transition-all duration-400 hover:-translate-y-0.5 hover:bg-ink-900"
          >
            お知らせ一覧
            <span className="grid h-6 w-6 place-items-center rounded-full bg-sun-500 text-teal-900 transition-transform duration-400 group-hover:translate-x-1">
              <svg viewBox="0 0 20 20" className="h-3 w-3" aria-hidden="true">
                <path d="M4 10h11M10 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
