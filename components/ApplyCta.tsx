/* The school runs a single line, so one block rather than ikku's two. */
const TELS = [
  {
    label: "入校・教習・合宿免許に関するお問い合わせ",
    tel: "0857-22-7207",
    hours: ["平日 8:40〜19:00", "土日祝 8:40〜17:00"],
  },
];

const ACTIONS = [
  {
    title: "入校のお申し込み",
    sub: "Application",
    href: "https://tds.ac.jp/application/",
    cls: "bg-orange-500 hover:bg-orange-600 text-white",
  },
  {
    title: "資料請求",
    sub: "Request",
    href: "https://tds.ac.jp/request_select/",
    cls: "bg-teal-600 hover:bg-teal-700 text-white",
  },
  {
    title: "お問い合わせ",
    sub: "Contact",
    href: "https://tds.ac.jp/contact/",
    cls: "bg-teal-900 hover:bg-ink-900 text-white",
  },
];

export default function ApplyCta() {
  return (
    <section id="apply" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <div data-reveal className="text-center">
          <p className="h2-title font-[var(--font-en)] font-semibold text-ink-900">
            Contact
          </p>
          <h2 className="h2-subtitle jp-wrap font-bold text-ink-900">
            入校申込み / 資料請求 / お問い合わせ
          </h2>
        </div>

        {/* Phone blocks */}
        <div className="mx-auto mt-10 grid max-w-[680px] gap-5">
          {TELS.map((t, i) => (
            <div
              key={t.label}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
              className="rounded-2xl border-2 border-sun-500 bg-white px-6 py-7 text-center"
            >
              <p className="jp-wrap font-bold text-ink-900">{t.label}</p>
              <a
                href={`tel:${t.tel.replace(/-/g, "")}`}
                className="mt-3 inline-flex items-center gap-3 font-[var(--font-en)] text-[34px] font-bold leading-none tracking-tight text-teal-700 transition-colors hover:text-orange-600 sm:text-[40px]"
              >
                <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                  <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z" />
                </svg>
                {t.tel}
              </a>
              <p className="mt-3 t-sm text-ink-700">
                {t.hours.map((h) => (
                  <span key={h} className="block">
                    {h}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {ACTIONS.map((a, i) => (
            <a
              key={a.title}
              href={a.href}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              className={`sheen group flex items-center justify-between gap-4 rounded-xl px-7 py-6 transition-all duration-400 hover:-translate-y-1 ${a.cls}`}
            >
              <span className="relative z-10 text-left">
                <span className="block font-[var(--font-en)] t-sm font-semibold uppercase tracking-[0.24em] opacity-75">
                  {a.sub}
                </span>
                <span className="mt-0.5 block t-lg font-bold">{a.title}</span>
              </span>
              <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/20 transition-transform duration-400 group-hover:translate-x-1">
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden="true">
                  <path d="M4 10h11M10 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
