import Image from "next/image";
import { SectionHeading, TextLink } from "./ui";

const PLANS = [
  {
    no: "01",
    en: "Schedule",
    name: "スケジュールプラン",
    body: "教習を受ける時間が不規則な方に、効率的に教習を受けていただくプランです。あなたのライフスタイルを参考にしてオリジナルプランを作成します。",
    img: "/images/plan_01.jpg",
    accent: "from-teal-500 to-teal-700",
    chip: "bg-teal-600",
  },
  {
    no: "02",
    en: "Free",
    name: "フリープラン",
    body: "ご自身の予定に合わせて教習できるので、忙しい方に選ばれています。長期間で免許取得を考えている方におすすめです。",
    img: "/images/plan_02.jpg",
    accent: "from-sun-500 to-orange-500",
    chip: "bg-orange-500",
  },
  {
    no: "03",
    en: "Speed",
    name: "スピードプラン",
    body: "いつまでに免許を取得しなくてはと心配されているあなたへ!! ご相談に応じます。窓口でお申し出ください。",
    img: "/images/plan_03.jpg",
    accent: "from-plum-500 to-orange-600",
    chip: "bg-plum-500",
  },
];

export default function Plans() {
  return (
    <section id="plan" className="relative overflow-hidden bg-paper py-28 lg:py-36">
      {/* lane-marking motif */}
      <div
        aria-hidden="true"
        className="lane-dash pointer-events-none absolute inset-x-0 top-16 -z-10 h-1.5 text-teal-500/12"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 bottom-10 -z-10 select-none font-[var(--font-en)] text-[15vw] font-light leading-none text-teal-900/[0.035] lg:text-[10rem]"
      >
        Plan
      </span>

      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <SectionHeading
          en="3 Plans"
          jp={
            <>
              <span className="text-teal-600">３つ</span>のプラン
            </>
          }
          lead="３つのプランを用意しているので、無理なく免許取得ができます。短時間での取得はもちろん、バイトや仕事をしながら計画的な取得もできます。"
        />

        <div className="mt-16 grid gap-8 lg:mt-20 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <article
              key={plan.no}
              data-reveal="zoom"
              style={{ ["--reveal-delay" as string]: `${i * 140}ms` }}
              className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-card)] ring-1 ring-line/60 transition-all duration-600 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-2.5 hover:shadow-[var(--shadow-lift)] hover:ring-teal-200"
            >
              {/* top accent bar */}
              <span
                className={`block h-1.5 w-full bg-gradient-to-r ${plan.accent}`}
              />

              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={plan.img}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/55 to-transparent" />

                {/* number chip */}
                <span
                  className={`absolute left-6 top-6 flex h-14 w-14 flex-col items-center justify-center rounded-2xl text-white shadow-lg ${plan.chip}`}
                >
                  <span className="font-[var(--font-en)] text-[0.5rem] tracking-[0.18em] opacity-80">
                    PLAN
                  </span>
                  <span className="font-[var(--font-en)] text-[1.28rem] font-medium leading-none">
                    {plan.no}
                  </span>
                </span>
              </div>

              <div className="flex flex-1 flex-col p-8">
                <p className="font-[var(--font-en)] text-[0.62rem] font-medium uppercase tracking-[0.34em] text-ink-300">
                  {plan.en}
                </p>
                <h3 className="jp-wrap mt-2.5 text-[1.28rem] font-bold leading-snug text-ink-900">
                  {plan.name}
                </h3>
                <p className="jp-wrap mt-5 flex-1 text-[0.86rem] leading-[2.05] text-ink-700">
                  {plan.body}
                </p>
                <div className="mt-7 border-t border-line pt-6">
                  <TextLink href="#course">このプランを見る</TextLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
