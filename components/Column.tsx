import Image from "next/image";
import { Button, SectionHeading, TextLink } from "./ui";

/** Blog-style entries so staff can keep publishing new columns. */
const COLUMNS = [
  {
    date: "2026.08.12",
    cat: "免許の基礎知識",
    title: "準中型免許でどんな車が運転できる？普通免許との違いを解説",
    excerpt:
      "2017年に新設された準中型免許。車両総重量7.5トン未満まで運転でき、就職の幅がぐっと広がります。",
    img: "/images/image_juntyu_ryokin.jpg",
  },
  {
    date: "2026.07.28",
    cat: "教習のコツ",
    title: "仮免許学科試験に一発合格するための勉強法まとめ",
    excerpt:
      "効果測定でつまずきやすいポイントと、自習室を活用した効率のよい学科対策をご紹介します。",
    img: "/images/shisetsu01_img03.jpg",
  },
  {
    date: "2026.07.09",
    cat: "スクールバス",
    title: "通学がラクになる！無料スクールバスの上手な使い方",
    excerpt:
      "13路線80便を毎日運行中。各路線以外の場所でも送迎できるので、まずはご相談ください。",
    img: "/images/reason04_top.jpg",
  },
];

export default function Column() {
  return (
    <section id="column" className="relative overflow-hidden bg-paper py-28 lg:py-36">
      <div className="dot-grid pointer-events-none absolute right-0 top-16 -z-10 h-64 w-64 text-teal-500/12" />

      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            en="Column"
            jp="免許Column"
            lead="免許取得に役立つ情報を、教習所スタッフが更新しています。"
            align="left"
          />
          <div data-reveal className="hidden lg:block">
            <Button href="#column" variant="outline">
              コラム一覧
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:mt-20 lg:grid-cols-3">
          {COLUMNS.map((post, i) => (
            <article
              key={post.title}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 130}ms` }}
              className="group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-card)] ring-1 ring-line/60 transition-all duration-600 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-2.5 hover:shadow-[var(--shadow-lift)] hover:ring-teal-200"
            >
              <a href="#column" className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.img}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110"
                />
                <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3.5 py-1.5 text-[0.66rem] font-bold text-teal-700 backdrop-blur">
                  {post.cat}
                </span>
              </a>

              <div className="flex flex-1 flex-col p-7">
                <time className="font-[var(--font-en)] text-[0.74rem] tracking-[0.08em] text-ink-300">
                  {post.date}
                </time>
                <h3 className="jp-wrap mt-2.5 text-[1.02rem] font-bold leading-[1.7] text-ink-900 transition-colors group-hover:text-teal-700">
                  <a href="#column">{post.title}</a>
                </h3>
                <p className="jp-wrap mt-3.5 flex-1 text-[0.82rem] leading-[2] text-ink-700">
                  {post.excerpt}
                </p>
                <div className="mt-6 border-t border-line pt-5">
                  <TextLink href="#column">続きを読む</TextLink>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-12 flex justify-center lg:hidden">
          <Button href="#column" variant="outline">
            コラム一覧
          </Button>
        </div>
      </div>
    </section>
  );
}
