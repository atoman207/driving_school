import { SectionHeading } from "./ui";

const INFO = [
  { k: "所在地", v: "〒680-0801 鳥取県鳥取市松並町3-122" },
  { k: "TEL", v: "0857-22-7207", tel: true },
  { k: "FAX", v: "0857-22-6900" },
  { k: "教習種目", v: "普通・中型・準中型・大型特殊" },
  { k: "指定", v: "鳥取県公安委員会指定" },
];

export default function Access() {
  return (
    <section id="access" className="relative overflow-hidden bg-paper-warm py-28 lg:py-36">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <SectionHeading
          en="Access"
          jp="アクセス"
          lead="鳥取砂丘に近い鳥取市松並町。無料スクールバスでご自宅の近くまで送迎します。"
        />

        <div className="mt-16 overflow-hidden rounded-[2.25rem] bg-white shadow-[var(--shadow-card)] ring-1 ring-line/60 lg:mt-20">
          <div className="grid lg:grid-cols-[1fr_1.15fr]">
            {/* ---------- Details ---------- */}
            <div data-reveal="left" className="order-2 p-9 lg:order-1 lg:p-12">
              <p className="font-[var(--font-en)] text-[0.62rem] font-medium uppercase tracking-[0.36em] text-teal-600">
                Tottori Tobu Driving School
              </p>
              <h3 className="jp-wrap mt-3 text-[1.35rem] font-bold leading-snug text-ink-900 lg:text-[1.55rem]">
                学校法人東雲学園
                <br />
                鳥取県東部自動車学校
              </h3>

              <dl className="mt-8 divide-y divide-line border-y border-line">
                {INFO.map((row) => (
                  <div
                    key={row.k}
                    className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 py-4"
                  >
                    <dt className="text-[0.76rem] font-bold tracking-[0.06em] text-teal-700">
                      {row.k}
                    </dt>
                    <dd className="jp-wrap text-[0.9rem] leading-relaxed text-ink-900">
                      {row.tel ? (
                        <a
                          href={`tel:${row.v}`}
                          className="font-[var(--font-en)] text-[1.35rem] font-semibold tracking-tight text-teal-700 transition-colors hover:text-orange-600"
                        >
                          {row.v}
                        </a>
                      ) : (
                        row.v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=鳥取県東部自動車学校"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sheen group inline-flex items-center gap-2.5 rounded-full bg-teal-600 px-6 py-3.5 text-[0.85rem] font-bold text-white shadow-[0_14px_30px_-14px_rgba(0,137,163,.85)] transition-all duration-400 hover:-translate-y-0.5 hover:bg-teal-700"
                >
                  <svg viewBox="0 0 24 24" className="relative z-10 h-4 w-4" aria-hidden="true">
                    <path
                      d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="10" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                  <span className="relative z-10">Googleマップで開く</span>
                </a>
                <a
                  href="#apply"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-teal-600/30 bg-white px-6 py-3.5 text-[0.85rem] font-bold text-teal-800 transition-all duration-400 hover:-translate-y-0.5 hover:border-teal-600"
                >
                  無料送迎バスについて
                </a>
              </div>
            </div>

            {/* ---------- Map ---------- */}
            <div data-reveal="right" className="order-1 min-h-[22rem] lg:order-2 lg:min-h-[34rem]">
              <iframe
                title="鳥取県東部自動車学校の地図"
                src="https://www.google.com/maps?q=%E9%B3%A5%E5%8F%96%E7%9C%8C%E9%B3%A5%E5%8F%96%E5%B8%82%E6%9D%BE%E4%B8%A6%E7%94%BA3-122&hl=ja&z=16&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[22rem] w-full border-0 grayscale-[15%] transition-[filter] duration-700 hover:grayscale-0 lg:min-h-[34rem]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
