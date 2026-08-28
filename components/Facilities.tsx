import Image from "next/image";

const FACILITIES = [
  { name: "外観", img: "/images/hero_about_pc.jpg" },
  { name: "コース", img: "/images/shisetsu01_img01.jpg" },
  { name: "受付", img: "/images/ttr01.jpg" },
  { name: "自習室", img: "/images/shisetsu01_img03.jpg" },
  { name: "待合", img: "/images/shisetsu02_img02.jpg" },
  { name: "女性専用自習室・休憩室", img: "/images/shisetsu02_top.jpg" },
  { name: "相談コーナー", img: "/images/shisetsu02_img05a.jpg" },
  { name: "自販機", img: "/images/shisetsu02_img06.jpg" },
  { name: "スクールバス", img: "/images/shisetsu01_img02.jpg" },
  { name: "教習車", img: "/images/top_tugaku01.jpg" },
  { name: "コース全景", img: "/images/shisetsu01_top.jpg" },
  { name: "リフレッシュスペース", img: "/images/shisetsu02_img04.jpg" },
];

export default function Facilities() {
  return (
    <section id="facility" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <div data-reveal className="text-center">
          <p className="h2-title font-[var(--font-en)] font-semibold text-ink-900">
            Facility
          </p>
          <h2 className="h2-subtitle jp-wrap font-bold text-ink-900">施設紹介</h2>
        </div>

        {/* Plain image grid with the caption set beneath, as on ikku-kds */}
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
          {FACILITIES.map((f, i) => (
            <figure
              key={f.name}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${(i % 4) * 80}ms` }}
              className="group"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#f1efe8]">
                <Image
                  src={f.img}
                  alt={f.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-108"
                />
              </div>
              <figcaption className="jp-wrap mt-3 text-center font-bold text-ink-900">
                {f.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
