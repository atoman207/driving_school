import Image from "next/image";

const LICENSES = [
  {
    name: "普通自動車",
    sub: "AT・MT",
    body: "学割などキャンペーンでお得に免許取得できます。",
    img: "/images/image_hutsu_ryokin.jpg",
  },
  {
    name: "準中型自動車",
    sub: "車両総重量 7.5t 未満",
    body: "宅配便やコンビニの集配車両をはじめ、車両総重量7.5トン未満の小型トラックを運転することができます。",
    img: "/images/image_juntyu_ryokin.jpg",
  },
  {
    name: "中型自動車",
    sub: "マイクロバス等",
    body: "中型貨物自動車やマイクロバス等が運転できる免許です。",
    img: "/images/image_tyugata_ryokin.jpg",
  },
  {
    name: "大型特殊自動車",
    sub: "クレーン・フォークリフト等",
    body: "クレーン・ホイールローダー・フォークリフト等の大型特殊車両を公道で運転できる免許です。",
    img: "/images/image_daitoku_ryokin.jpg",
  },
];

/* Simple line pictograms of the four vehicle classes the school teaches. */
const VEHICLES = [
  // car
  <>
    <path d="M4 15h20M6 15l2.4-5.2A2 2 0 0 1 10.2 8.6h7.6a2 2 0 0 1 1.8 1.2L22 15" />
    <path d="M4 15v3.2M24 15v3.2" />
    <circle cx="9" cy="18.4" r="1.8" />
    <circle cx="19" cy="18.4" r="1.8" />
  </>,
  // small truck
  <>
    <path d="M3 17.6V8.4h12v9.2M15 11.6h4l3 3.2v2.8" />
    <circle cx="8" cy="18.6" r="1.8" />
    <circle cx="19" cy="18.6" r="1.8" />
  </>,
  // large truck
  <>
    <path d="M2 17.4V7.6h13.5v9.8M15.5 10.6h4.2L24 14.8v2.6" />
    <circle cx="7.5" cy="18.4" r="1.8" />
    <circle cx="20" cy="18.4" r="1.8" />
  </>,
  // forklift
  <>
    <path d="M4 17V8h7v9M11 12h4l2 5M20 5v12M20 17h3" />
    <circle cx="8" cy="18.6" r="1.8" />
    <circle cx="16.5" cy="18.6" r="1.6" />
  </>,
];

export default function Licenses() {
  return (
    <section id="license" className="bg-[#fbfaf5] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <div data-reveal className="text-center">
          <p className="h2-title font-[var(--font-en)] font-semibold text-ink-900">
            License
          </p>
          <h2 className="h2-subtitle jp-wrap font-bold text-ink-900">免許一覧</h2>
        </div>

        {/* Lineup statement card — ikku's bordered white panel */}
        <div
          data-reveal
          className="mx-auto mt-8 max-w-[960px] rounded-2xl border-2 border-sun-500 bg-white px-6 py-9 text-center"
        >
          <div className="flex items-end justify-center gap-7 text-ink-500">
            {VEHICLES.map((v, i) => (
              <svg
                key={i}
                viewBox="0 0 28 22"
                aria-hidden="true"
                className="h-8 w-10 sm:h-10 sm:w-12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {v}
              </svg>
            ))}
          </div>

          <p className="jp-wrap mt-6 t-2xl font-bold text-ink-900">
            あなたのライフプランにお応えできる幅広いラインナップ
          </p>
          <span className="mx-auto mt-5 block h-0.5 w-full max-w-[720px] bg-sun-500" />
          <p className="jp-wrap mt-5 t-md leading-[2.1] text-ink-700">
            東部自動車学校は普通車、準中型車、中型車、大型特殊車の4車種に対応しております。
            <br className="hidden sm:block" />
            皆様が免許取得できるように根気強くサポートをさせていただきます。
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LICENSES.map((lic, i) => (
            <article
              key={lic.name}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
              className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-[var(--shadow-card)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-2"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={lic.img}
                  alt={lic.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-108"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="jp-wrap font-bold text-ink-900">{lic.name}</h3>
                <p className="mt-2 inline-flex w-fit rounded bg-sun-500 px-2.5 py-1 t-sm font-bold text-teal-900">
                  {lic.sub}
                </p>
                <p className="jp-wrap mt-3 flex-1 t-sm leading-[1.95] text-ink-700">
                  {lic.body}
                </p>
                <a
                  href="https://tds.ac.jp/tsugaku/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link mt-4 inline-flex items-center gap-2 border-t border-line pt-4 t-sm font-bold text-teal-700 hover:text-orange-600"
                >
                  料金や内容など詳しくはこちら
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-teal-600/10 transition-transform duration-400 group-hover/link:translate-x-1">
                    <svg viewBox="0 0 20 20" className="h-2.5 w-2.5" aria-hidden="true">
                      <path d="M4 10h11M10 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
