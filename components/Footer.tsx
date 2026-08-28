import Image from "next/image";
import Link from "next/link";

const LINKS: { heading: string; items: { label: string; href: string }[] }[] = [
  {
    heading: "教習について",
    items: [
      { label: "学校案内", href: "#about" },
      { label: "選ばれる理由", href: "#reason" },
      { label: "3つのプラン", href: "#plan" },
      { label: "免許一覧", href: "#license" },
    ],
  },
  {
    heading: "コース",
    items: [
      { label: "通学コース", href: "#course" },
      { label: "合宿免許", href: "#course" },
      { label: "無料スクールバス", href: "#reason" },
      { label: "施設紹介", href: "#facility" },
    ],
  },
  {
    heading: "ご案内",
    items: [
      { label: "免許Column", href: "#column" },
      { label: "アクセス", href: "#access" },
      { label: "入校のお申し込み", href: "#apply" },
      { label: "お問い合わせ", href: "#apply" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-900 text-white">
      {/* ---------- Main ---------- */}
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr]">
          {/* Identity */}
          <div>
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/logo.png"
                alt="自動車教習・合宿免許なら 鳥取県東部自動車学校"
                width={310}
                height={59}
                className="h-auto w-auto max-w-[170px] object-contain sm:max-w-[190px]"
              />
            </Link>

            <address className="mt-8 not-italic text-[0.86rem] leading-[2.1] text-white/70">
              学校法人東雲学園　鳥取県東部自動車学校
              <br />
              〒680-0801 鳥取県鳥取市松並町3-122
              <br />
              TEL：
              <a
                href="tel:0857-22-7207"
                className="font-[var(--font-en)] tracking-tight text-white transition-colors hover:text-sun-400"
              >
                0857-22-7207
              </a>
              <br />
              FAX：
              <span className="font-[var(--font-en)] tracking-tight">0857-22-6900</span>
              <br />
              教習種目：普通・中型・準中型・大型特殊
            </address>

            {/* Social */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://tottori-tobuds.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[0.76rem] font-bold text-white/80 transition-all duration-400 hover:-translate-y-0.5 hover:border-sun-500/60 hover:text-sun-400"
              >
                合宿免許サイト
                <svg viewBox="0 0 20 20" className="h-3 w-3" aria-hidden="true">
                  <path
                    d="M6 14L14 6M8 6h6v6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-3">
            {LINKS.map((col) => (
              <nav key={col.heading}>
                <h3 className="border-b border-white/12 pb-3 text-[0.8rem] font-bold tracking-[0.1em] text-sun-400">
                  {col.heading}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="group inline-flex items-center gap-2.5 text-[0.84rem] text-white/70 transition-colors hover:text-white"
                      >
                        <span className="h-px w-3 bg-white/30 transition-all duration-400 group-hover:w-5 group-hover:bg-sun-500" />
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Bottom ---------- */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-7 lg:px-10">
          <p className="font-[var(--font-en)] text-[0.7rem] tracking-[0.08em] text-white/45">
            © {new Date().getFullYear()} Tottori Tobu Driving School. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[0.74rem] text-white/45 transition-colors hover:text-white">
              プライバシーポリシー
            </a>
            <a href="#" className="text-[0.74rem] text-white/45 transition-colors hover:text-white">
              サイトマップ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
