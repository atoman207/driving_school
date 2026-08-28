const GROUPS = [
  {
    title: "入校をご検討中の方へ",
    img: "/images/hero_riyu_pc.jpg",
    links: [
      { label: "各種免許 / 教習料金", href: "#license" },
      { label: "おすすめプラン", href: "#plan" },
      { label: "無料スクールバスについて", href: "#reason" },
      { label: "入校について", href: "https://tds.ac.jp/application/", external: true },
    ],
  },
  {
    title: "在校生の方へ",
    img: "/images/hero_tsugaku_pc.jpg",
    links: [
      { label: "学科 / 技能教習の受講方法", href: "https://tds.ac.jp/flow/", external: true },
      { label: "修了検定・卒業検定・効果測定について", href: "https://tds.ac.jp/flow/", external: true },
      { label: "各種資料", href: "https://tds.ac.jp/faq/", external: true },
    ],
  },
  {
    title: "各種講習のご案内",
    img: "/images/ttr01.jpg",
    links: [
      { label: "高齢者講習", href: "https://tds.ac.jp/counterplan/", external: true },
      { label: "ペーパードライバー講習", href: "https://tds.ac.jp/counterplan/", external: true },
      { label: "企業講習", href: "https://tds.ac.jp/counterplan/", external: true },
      { label: "取得時講習 / 初心運転者講習", href: "https://tds.ac.jp/counterplan/", external: true },
    ],
  },
];

function Chevron() {
  return (
    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink-900 text-white transition-transform duration-400 group-hover/link:translate-x-1">
      <svg viewBox="0 0 20 20" className="h-3 w-3" aria-hidden="true">
        <path
          d="M4 10h11M10 5l5 5-5 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function PurposeMenu() {
  return (
    <section id="purpose" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <div data-reveal className="text-center">
          <p className="h2-title font-[var(--font-en)] font-semibold text-ink-900">
            Menu
          </p>
          <h2 className="h2-subtitle jp-wrap font-bold text-ink-900">目的別メニュー</h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-6">
          {GROUPS.map((g, i) => (
            <div
              key={g.title}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}
              className="relative"
            >
              {/* photo header with dark scrim + title */}
              <div className="relative aspect-[16/7] overflow-hidden rounded-t-xl">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${g.img})` }}
                />
                <div className="absolute inset-0 bg-ink-900/45" />
                <h3 className="absolute inset-0 grid place-items-center px-4 text-center t-xl font-bold text-white [text-shadow:0_2px_12px_rgba(0,0,0,.6)]">
                  {g.title}
                </h3>
              </div>

              {/* bordered link card, pulled up over the photo as on ikku */}
              <div className="relative -mt-6 mx-3 rounded-xl border-2 border-sun-500 bg-white p-5 shadow-[0_10px_26px_-16px_rgba(12,59,69,.4)]">
                <ul className="space-y-1">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...(l.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="group/link flex items-center gap-3 border-l-4 border-sun-500 py-2.5 pl-3 transition-colors hover:text-teal-700"
                      >
                        <span className="jp-wrap min-w-0 flex-1 font-bold text-ink-900 group-hover/link:text-teal-700">
                          {l.label}
                        </span>
                        <Chevron />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
