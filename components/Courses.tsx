import Image from "next/image";
import { SectionHeading, TextLink } from "./ui";

export default function Courses() {
  return (
    <section id="course" className="relative overflow-hidden bg-paper py-28 lg:py-36">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-24 -z-10 select-none font-[var(--font-en)] text-[15vw] font-light leading-none text-teal-900/[0.035] lg:text-[10rem]"
      >
        Course
      </span>

      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <SectionHeading
          en="Course"
          jp="通学 / 合宿コース"
          lead="通学はもちろん合宿免許にも対応しております。効率的に教習を受けて頂けるようオリジナルプランを作成する『スケジュールプラン』や、長期で免許取得を考えている方にオススメの『フリープラン』など、自分のライフスタイルに合わせて通える通学コース。送迎範囲・時間が充実した無料スクールバスでご自宅の近くまで送迎します。"
        />

        <div className="mt-16 grid gap-8 lg:mt-20 lg:grid-cols-2">
          {/* ---------------- 通学コース ---------------- */}
          <article
            data-reveal="left"
            className="group relative flex flex-col overflow-hidden rounded-[2.25rem] bg-white shadow-[var(--shadow-card)] ring-1 ring-line/60 transition-all duration-600 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src="/images/hero_tsugaku_pc.jpg"
                alt="教習車で指導を受ける教習生"
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-teal-900/10 to-transparent" />
              <div className="absolute bottom-6 left-7">
                <p className="font-[var(--font-en)] text-[0.6rem] font-medium tracking-[0.36em] text-sun-400">
                  Commuting
                </p>
                <h3 className="mt-1.5 text-[1.6rem] font-black text-white [text-shadow:0_3px_18px_rgba(0,0,0,.5)]">
                  通学コース
                </h3>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-8">
              <p className="jp-wrap text-[0.88rem] leading-[2.05] text-ink-700">
                自分で自由に作成できるプランや、スピード取得できるプランなど３つのプランをご用意。
                そのほかにも環境大学、鳥取大学、専門学校、高校生向けの限定プランもあります！
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {["環境大学", "鳥取大学", "専門学校", "高校生限定"].map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-teal-50 px-4 py-1.5 text-[0.72rem] font-bold text-teal-700"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-auto border-t border-line pt-6">
                <TextLink href="#license">料金や内容など詳しくはこちら</TextLink>
              </div>
            </div>
          </article>

          {/* ---------------- 合宿免許 ---------------- */}
          <article
            data-reveal="right"
            style={{ ["--reveal-delay" as string]: "110ms" }}
            className="group relative flex flex-col overflow-hidden rounded-[2.25rem] bg-teal-900 shadow-[var(--shadow-card)] transition-all duration-600 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src="/images/top_gasshuku01.jpg"
                alt="合宿免許のイメージ"
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900 via-teal-900/25 to-transparent" />
              <div className="absolute bottom-6 left-7">
                <p className="font-[var(--font-en)] text-[0.6rem] font-medium tracking-[0.36em] text-sun-400">
                  Training Camp
                </p>
                <h3 className="mt-1.5 text-[1.6rem] font-black text-white [text-shadow:0_3px_18px_rgba(0,0,0,.5)]">
                  合宿免許
                </h3>
              </div>

              {/* corner badge */}
              <span className="absolute right-6 top-6 rounded-full bg-sun-500 px-4 py-2 text-[0.72rem] font-black text-teal-900 shadow-lg">
                最短 AT 13日
              </span>
            </div>

            <div className="flex flex-1 flex-col p-8">
              <p className="jp-wrap text-[0.88rem] leading-[2.05] text-teal-50/85">
                普通自動車の最短卒業がATは13日、MTは15日で可能！
                快適なホテル、3食の食事付、交通費支給などがパックになった合宿コースです。
              </p>

              {/* highlight strip */}
              <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-2xl bg-white/12">
                {[
                  { k: "最短", v: "13日", s: "AT / MT 15日" },
                  { k: "30歳まで", v: "追加0円", s: "卒業まで無料" },
                  { k: "パック", v: "3食付", s: "交通費支給" },
                ].map((item) => (
                  <div key={item.k} className="bg-teal-900 px-3 py-4 text-center">
                    <p className="text-[0.6rem] font-bold tracking-wide text-sun-400">
                      {item.k}
                    </p>
                    <p className="mt-1 text-[1.02rem] font-black text-white">{item.v}</p>
                    <p className="mt-0.5 text-[0.58rem] text-teal-50/60">{item.s}</p>
                  </div>
                ))}
              </div>

              <p className="jp-wrap mt-5 text-[0.82rem] leading-[2] text-teal-50/70">
                空き時間には鳥取砂丘をはじめ、観光スポットめぐりをして旅行気分で楽しんでください。
              </p>

              <div className="mt-auto border-t border-white/12 pt-6">
                <a
                  href="https://tottori-tobuds.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2 text-[0.86rem] font-bold text-sun-400 transition-colors hover:text-sun-500"
                >
                  合宿免許の専用サイトへ
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/12 transition-colors duration-400 group-hover/link:bg-sun-500 group-hover/link:text-teal-900">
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
                  </span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
