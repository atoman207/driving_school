"use client";

import { useState } from "react";

const QA = [
  {
    q: "入校の手続きはどうすればよいですか？",
    a: "窓口・お電話・ホームページのいずれからでもお申し込みいただけます。ご来校の際は本人確認書類をご持参ください。ご不明な点は受付までお気軽にご相談ください。",
  },
  {
    q: "卒業までどのくらいの期間がかかりますか？",
    a: "普通車ATの場合、通学で最短2週間〜1か月半程度が目安です。合宿免許ならATは最短13日、MTは最短15日で卒業が可能です。ご希望の時期に合わせてスケジュールをご提案します。",
  },
  {
    q: "できるだけ早く免許を取りたいのですが、可能ですか？",
    a: "「スピードプラン」をご用意しています。いつまでに免許が必要かをお伝えいただければ、ご相談に応じて教習計画を組みます。窓口でお申し出ください。",
  },
  {
    q: "無料スクールバスはどの範囲まで送迎してもらえますか？",
    a: "鳥取市〜岩美郡〜八頭郡〜新温泉町まで、13路線80便を毎日運行しています。各路線以外の場所でも送迎できる場合がありますので、まずはご相談ください。",
  },
  {
    q: "仕事やアルバイトと両立しながら通えますか？",
    a: "「フリープラン」ならご自身の予定に合わせて教習を予約できます。不規則な勤務の方には、生活リズムに合わせた「スケジュールプラン」もご用意しています。",
  },
  {
    q: "学生向けの割引はありますか？",
    a: "環境大学・鳥取大学・専門学校・高校生向けの限定プランや、学割などのキャンペーンをご用意しています。時期により内容が変わりますのでお問い合わせください。",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#eef4f5] py-20 lg:py-24">
      <div className="mx-auto max-w-[1000px] px-5">
        <div data-reveal className="text-center">
          <p className="h2-title font-[var(--font-en)] font-semibold text-ink-900">
            FAQ
          </p>
          <h2 className="h2-subtitle jp-wrap font-bold text-ink-900">よくある質問</h2>
        </div>

        <div className="mt-10 space-y-3">
          {QA.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}
                className="overflow-hidden rounded-xl bg-white"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left transition-colors hover:bg-teal-50/60"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sun-500 font-[var(--font-en)] text-[18px] font-bold text-teal-900">
                      Q
                    </span>
                    <span className="jp-wrap min-w-0 flex-1 font-bold text-ink-900">
                      {item.q}
                    </span>
                    <span
                      className={[
                        "grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-600 text-white transition-transform duration-400",
                        isOpen ? "rotate-45" : "",
                      ].join(" ")}
                    >
                      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden="true">
                        <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-panel-${i}`}
                  className={[
                    "grid transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  ].join(" ")}
                >
                  <div className="overflow-hidden">
                    <div className="flex gap-4 border-t border-line px-5 py-5">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal-600 font-[var(--font-en)] text-[18px] font-bold text-white">
                        A
                      </span>
                      <p className="jp-wrap t-md leading-[2.05] text-ink-700">{item.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div data-reveal className="mt-9 text-center">
          <a
            href="https://tds.ac.jp/faq/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-teal-900 px-9 py-3.5 t-md font-bold text-white transition-all duration-400 hover:-translate-y-0.5 hover:bg-ink-900"
          >
            よくある質問一覧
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
