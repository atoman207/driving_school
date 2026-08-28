import Image from "next/image";

const NEEDS = [
  "短期で運転免許をとりたい",
  "無理なくバイトや仕事をしながら免許を取りたい",
  "春休みや帰省中に免許を取りたい",
  "準中型車、中型車、大型特殊車の免許が欲しい",
];

/** The four decisive points, shown as overlapping white discs as on ikku-kds. */
const REASONS = [
  { title: "無料バスの\n送迎エリアが充実", href: "#reason" },
  { title: "お得な学生プランが\n充実", href: "#plan" },
  { title: "自分のペースで\n選べるプラン", href: "#plan" },
  { title: "指導員が多いから\nはやいスムーズ", href: "#reason" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#eef4f5] py-20 lg:py-28">
      {/* Ghost wordmark, as ikku sets behind its About block */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-24 -z-0 hidden select-none font-[var(--font-en)] text-[54px] font-semibold leading-[1.5] tracking-[0.12em] text-white/70 lg:block"
      >
        TOBU
        <br />
        Driving
        <br />
        School
      </span>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5">
        {/* ---------- Heading ---------- */}
        <div data-reveal className="text-center">
          <p className="h2-title font-[var(--font-en)] font-semibold text-ink-900">
            About Us
          </p>
          <h2 className="h2-subtitle jp-wrap font-bold text-ink-900">
            東部自動車学校について
          </h2>
        </div>

        <div data-reveal className="jp-wrap mx-auto mt-2 max-w-3xl text-center t-md leading-[2.1] text-ink-700">
          東部自動車学校は普通自動車（AT/MT）、準中型車、中型車、大型特殊車に対応した
          鳥取市松並町にある、通学しやすく学生プランも豊富な自動車学校です。
        </div>

        {/* ---------- Needs ---------- */}
        <ul className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
          {NEEDS.map((need, i) => (
            <li
              key={need}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              className="flex items-center gap-3 rounded-xl border-2 border-sun-500 bg-white px-5 py-4"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sun-500 text-teal-900">
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden="true">
                  <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="jp-wrap font-bold text-ink-900">{need}</span>
            </li>
          ))}
        </ul>

        <p data-reveal className="jp-wrap mt-7 text-center t-lg font-bold text-ink-900">
          そのようなニーズに対応できる自動車学校です
        </p>

        {/* ---------- 4つの決め手 ---------- */}
        <div id="reason" className="mt-20 scroll-mt-24">
          <div data-reveal className="text-center">
            <h3 className="jp-wrap font-black text-ink-900">
              <span className="font-[var(--font-en)] text-[52px] leading-none text-teal-600 sm:text-[64px]">
                4
              </span>
              <span className="t-3xl align-middle">つの決め手!!</span>
            </h3>
            <p className="jp-wrap mt-3 flex items-center justify-center gap-3 t-lg font-bold text-ink-700">
              <span className="h-px w-6 bg-ink-300" />
              皆様が当校を選んだ理由とは?
              <span className="h-px w-6 bg-ink-300" />
            </p>
          </div>

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(0,420px)_1fr]">
            {/* discs */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {REASONS.map((r, i) => (
                <a
                  key={r.title}
                  href={r.href}
                  data-reveal="zoom"
                  style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
                  className="group mx-auto grid aspect-square w-full max-w-[190px] place-items-center rounded-full border-2 border-white bg-white text-center shadow-[0_10px_28px_-14px_rgba(12,59,69,.45)] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 hover:border-sun-500"
                >
                  <span className="jp-wrap whitespace-pre-line px-4 t-lg font-bold leading-[1.5] text-ink-900 transition-colors group-hover:text-teal-700">
                    {r.title}
                  </span>
                </a>
              ))}
            </div>

            {/* photo */}
            <div data-reveal="right" className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[var(--shadow-card)] lg:aspect-[16/11]">
              <Image
                src="/images/reason02_top.jpg"
                alt="指導員と一緒に運転する教習生"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
