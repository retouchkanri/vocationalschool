import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PhotoFrame from "@/components/PhotoFrame";
import CampusShowcase from "@/components/pages/CampusShowcase";
import HomeHero from "@/components/pages/HomeHero";
import HorsePortraitGallery from "@/components/pages/HorsePortraitGallery";
import NewsSection from "@/components/pages/NewsSection";
import TrainingCardDeck from "@/components/pages/TrainingCardDeck";
import SectionTitle from "@/components/SectionTitle";
import CtaSection from "@/components/CtaSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import NumbersBand from "@/components/NumbersBand";
import { Reveal, RevealGroup, RevealItem, RevealScale } from "@/components/Reveal";
import {
  CAMPUS_PHOTOS,
  GALLERY_PHOTOS,
  HORSE_PORTRAITS,
  LIFESTYLE_PHOTOS,
  TRAINING_PHOTOS,
} from "@/lib/photography";
import { getPublishedAnnouncements } from "@/lib/content";
import { SCHOOL, STATS } from "@/lib/site";

const TITLE = "【未経験から最短でJRA厩務員になるには】東関東馬事専門学院";
const DESCRIPTION =
  "JRA厩務員になるには東関東馬事専門学院。未経験から騎乗技術・競走馬管理・競馬知識を実践的に学び、2年目にJRA競馬学校厩務員課程の受験・合格を目指します。全国の競走馬育成牧場へのインターンシップや就職もサポート。厩務員になるにはバジガク";
const KEYWORDS = [
  "JRA厩務員",
  "JRA厩務員 学校",
  "厩務員 学校",
  "厩務員 専門学校",
  "厩務員になるには",
  "競馬 専門学校",
  "競走馬 専門学校",
  "バジガク",
  "合格者",
  "2年目で合格",
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/images/theme/img_top_toku_img_001.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/theme/img_top_toku_img_001.jpg"],
  },
};

const OPENCAMPUS_DATES = [
  { date: "1月10日（日）", badge: "最終受付中" as const },
];

type FeatureCard = {
  no: string;
  title: string;
  body: string;
  image: string;
  href: string;
  accentClass: string;
};

const FEATURES: FeatureCard[] = [
  {
    no: "1",
    title: "未経験から\n最短1年6か月\nJRA競馬学校\n厩務員合格へ",
    body: "在学中にJRA競馬学校厩務員課程を2回受験可能。平成28年以降、41名が在学中に合格し、多くの卒業生が競馬業界で活躍しています。",
    image: "/images/theme/002/feature-jra.jpg",
    href: "/jra",
    accentClass: "bg-primary border-primary",
  },
  {
    no: "2",
    title: "本校が管理する\n約120頭の馬たち\n担当馬制度で\n実践的に学べる",
    body: "約120頭の馬たちの中から担当馬を持ち、毎日実践的に学べる環境です。乗用馬から現役競走馬まで、幅広い経験を積むことができます。",
    image: "/images/theme/img_tokucho_img_002_5.jpg",
    href: "/features",
    accentClass: "bg-[#e9507b] border-[#e9507b]",
  },
  {
    no: "3",
    title: "在学中に最大6つの施設で学べる\n本校独自のインターンシップ制度",
    body: "提携する施設から６つの施設で現場経験を積み、学校で学んだ知識や技術を実践します。卒業後に即戦力として活躍できる力を養います。",
    image: "/images/theme/002/feature-intern.jpg",
    href: "/curriculum",
    accentClass: "bg-[#11a59b] border-[#11a59b]",
  },
  {
    no: "4",
    title: "入学前に学費30％の免除も！\nさらに、在学中に最大70万円戻る",
    body: "令和9年4月入学生を対象に学費30％（約99万円）納付免除。さらに在学中に最大70万円返戻や、授業費分割払いに対応しています。",
    image: "/images/theme/img_top_toku_img_005.jpg",
    href: "/admission",
    accentClass: "bg-[#8850ad] border-[#8850ad]",
  },
];

export default async function Home() {
  const news = await getPublishedAnnouncements();
  return (
    <div>
      {/* ===== 1. Hero (soushin.ed.jp-style full-viewport slider) ===== */}
      <HomeHero />

      {/* ===== 2. Training in action — playing-card gallery ===== */}
      <section id="training" className="scroll-mt-20 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="TRAINING"
            title="現場で学ぶ、本物の実践"
            compact
          />
          <TrainingCardDeck photos={TRAINING_PHOTOS} />
        </div>
      </section>

      {/* ===== 3. 募集状況 notice band ===== */}
      <section className="bg-paper py-14 md:py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <Reveal>
            <div className="paper-crumple">
              <div className="flex flex-col gap-8 p-8 md:flex-row md:items-center md:gap-10 md:p-12">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-alert px-4 py-1 text-xs font-bold tracking-wider text-white">
                      重要
                    </span>
                    <p className="font-display text-xs font-semibold tracking-[0.3em] text-primary">
                      ADMISSION INFORMATION
                    </p>
                  </div>
                  <h2 className="mt-4 font-mincho text-2xl font-bold leading-snug tracking-[0.06em] text-ink md:text-3xl">
                    令和9年4月生 募集案内
                  </h2>
                  <dl className="mt-5 space-y-2.5 text-sm leading-relaxed text-ink/80 md:text-[15px]">
                    <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                      <dt className="shrink-0 font-bold text-primary">出願締切</dt>
                      <dd>令和9年1月18日（月）</dd>
                    </div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                      <dt className="shrink-0 font-bold text-primary">選考方法</dt>
                      <dd>
                        随時選考のため、
                        <span className="font-bold text-alert">
                          定員になり次第、募集を終了します。
                        </span>
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-sm leading-relaxed text-ink/70">
                    令和9年4月生には、授業費30％（99万円）の納付が免除となる支援制度（入学内定者対象）をご用意しています。
                  </p>
                </div>
                <div className="shrink-0 self-center md:self-auto">
                  <Link
                    href="/admission"
                    className="group mx-auto inline-flex w-fit items-center justify-center gap-3 rounded-full border-2 border-primary bg-white px-8 py-4 text-base font-bold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white md:mx-0"
                  >
                    募集要項
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <NewsSection items={news} blogHref={SCHOOL.sns.blog} />

      {/* ===== 4a. Stats band (dark) ===== */}
      <NumbersBand>
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            light
            eyebrow="BAJIGAKU IN NUMBERS"
            title="数字で見る、本校の教育環境"
            lead="馬の学校選びは、卒業後の進路に直結します。規模と実績が、本校の学びを物語ります。"
          />
          <RevealGroup className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
            {STATS.map((stat) => (
              <RevealItem key={stat.label} className="text-center">
                <p className="font-display text-5xl font-semibold tracking-wide text-tan md:text-6xl">
                  <AnimatedCounter value={stat.value} />
                  <span className="ml-1 text-lg font-medium text-white/80 md:text-xl">
                    {stat.suffix}
                  </span>
                </p>
                <div className="rule-diamond mx-auto mt-5 w-16" aria-hidden />
                <p className="mt-4 text-xs leading-relaxed text-white/75 md:text-sm">
                  {stat.label}
                </p>
                {"note" in stat && stat.note ? (
                  <p className="mt-1 text-[11px] leading-relaxed text-white/55 md:text-xs">
                    {stat.note}
                  </p>
                ) : null}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </NumbersBand>

      {/* ===== 4b. 本校の特徴 digest ===== */}
      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="FEATURES"
            title="本校が選ばれる理由"
            lead="千葉・大阪に広がる8つの施設、全国の牧場とのネットワーク、そして約118頭の馬たち。恵まれた実践環境の中で、馬とともに学び、経験を積み重ねる毎日が、一人ひとりの可能性を広げ、夢への最短ルートを切り拓きます。"
          />
          <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((card) => (
              <RevealItem key={card.href} className="h-full">
                <Link
                  href={card.href}
                  className="group block h-full overflow-hidden rounded-2xl bg-white shadow-card shadow-card-hover"
                >
                  <div className={`border-[6px] border-b-0 p-1.5 pb-0 ${card.accentClass}`}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className={`relative flex min-h-48 items-end gap-3 px-5 pb-5 pt-4 text-white ${card.accentClass}`}>
                    <span className="font-display text-[78px] leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.9)]">
                      {card.no}
                    </span>
                    <h3 className="pb-1 font-mincho text-[1.05rem] font-bold leading-snug whitespace-pre-line md:text-[1.2rem]">
                      {card.title}
                    </h3>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal delay={0.2}>
            <p className="mt-12 text-center">
              <Link
                href="/features"
                className="group mx-auto inline-flex w-fit items-center justify-center gap-3 rounded-full border-2 border-primary px-8 py-4 text-base font-bold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white md:mx-0"
              >
                特徴を見る
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== Campus & environment ===== */}
      <section className="overflow-hidden bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="CAMPUS"
            title="夢を育てる、国内最大級の学びのフィールド。"
            lead="馬たちとともに学び、実践を重ねながら技術と知識を身につける。本物の現場で成長できる環境がここにあります。（山武施設／八街施設／大阪施設）"
          />
        </div>
        <CampusShowcase photos={CAMPUS_PHOTOS} />
      </section>

      {/* ===== Horse portraits ===== */}
      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            eyebrow="HORSES"
            title="1頭1頭が、心に残る存在になる。"
            lead={
              <>
                たくさんの馬たちと出会い、触れ合い、それぞれの個性や物語を知る。
                <br />
                その一つひとつの経験が、一生忘れられない思い出になります。
              </>
            }
          />
          <HorsePortraitGallery photos={HORSE_PORTRAITS} />
        </div>
      </section>

      {/* ===== Student lifestyle (1:1) ===== */}
      <section className="relative overflow-hidden bg-primary-deep py-16 md:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image
            src="/images/theme/img_kankyo_img_003_1.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[center_40%]"
          />
          <div className="absolute inset-0 bg-primary-deep/82" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-deep/45 via-transparent to-primary-deep/60" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            light
            eyebrow="LIFESTYLE"
            title="学びの先にある、毎日"
            lead="仲間との時間、寮生活、馬の世話——入学を決めるのは、授業だけではありません。"
          />
          <RevealGroup className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {LIFESTYLE_PHOTOS.map((photo) => (
              <RevealItem key={photo.src}>
                <PhotoFrame
                  src={photo.src}
                  alt={photo.alt}
                  aspect="story"
                  grade="documentary"
                  caption={photo.caption}
                  sizes="(min-width: 768px) 25vw, 50vw"
                />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ===== 5. 学校見学・オープンキャンパス ===== */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionTitle
                align="left"
                eyebrow="OPEN CAMPUS"
                title={
                  <>
                    まずは、馬たちに
                    <br />
                    会いに来てください。
                  </>
                }
              />
              <Reveal>
                <p className="text-sm leading-loose text-ink/80 md:text-[15px]">
                  入学をご検討中の方には、学校見学・オープンキャンパスへのご参加をおすすめしています。在校生の姿や授業内容、学校生活、馬業界が求める人材像など、実際に足を運ぶことで、本校ならではの教育環境を体感していただけます。説明会後には、乗馬体験や馬のお手入れ体験、在校生との交流もお楽しみいただけます。
                  JR東京駅（八重洲中央口）からの無料送迎もございますので、遠方の方も安心してご参加ください。
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-7">
                  <p className="text-xs font-bold tracking-wider text-primary">
                    現在、受付中の学校見学・オープンキャンパスは以下の日程になります。
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2.5">
                    {OPENCAMPUS_DATES.map((d) => (
                      <li
                        key={d.date}
                        className="rounded-full border border-tan/70 bg-white px-4 py-1.5 font-display text-sm font-semibold tracking-wider text-primary"
                      >
                        {d.badge ? (
                          <span className="mr-1.5 text-[10px] font-bold tracking-wide text-alert">
                            {d.badge}
                          </span>
                        ) : null}
                        {d.date}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="mt-9">
                  <Link
                    href="/opencampus"
                    className="group mx-auto inline-flex w-fit items-center justify-center gap-3 rounded-full border-2 border-primary bg-white px-10 py-4 text-base font-bold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white md:mx-0"
                  >
                    参加申込
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                  <p className="mt-4 text-xs leading-relaxed text-ink/60">
                    資料請求をいただいた方には、学校案内とあわせてオープンキャンパスのご案内もお送りしています。
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="relative mx-auto w-full max-w-[28rem] pb-8 pt-2 lg:max-w-none">
              <div className="relative min-h-[28rem] sm:min-h-[32rem] lg:min-h-[36rem]">
                {/* Large hero print — back of the stack */}
                <RevealScale className="absolute left-[6%] top-0 z-10 w-[86%] origin-center rotate-[5deg]">
                  <div className="bg-white p-2.5 pb-4 shadow-[0_12px_28px_rgba(17,17,17,0.22)] ring-1 ring-ink/8 transition-transform duration-500 hover:rotate-[3deg] md:p-3 md:pb-5">
                    <PhotoFrame
                      src="/images/uploads/ca1.JPG"
                      alt="オープンキャンパスで乗馬を体験する学生"
                      aspect="card"
                      grade="cinematic"
                      sizes="(min-width: 1024px) 40vw, 90vw"
                    />
                  </div>
                </RevealScale>

                {/* Smaller print — overlaps bottom-left of large */}
                <Reveal
                  delay={0.12}
                  className="absolute left-0 top-[48%] z-20 w-[48%] origin-center rotate-[7deg] sm:top-[52%]"
                >
                  <div className="bg-white p-2 pb-3.5 shadow-[0_10px_24px_rgba(17,17,17,0.2)] ring-1 ring-ink/8 transition-transform duration-500 hover:rotate-[5deg] md:p-2.5 md:pb-4">
                    <PhotoFrame
                      src="/images/uploads/ca2.JPG"
                      alt="オープンキャンパスでの騎乗トレーニング"
                      aspect="card"
                      grade="documentary"
                      sizes="(min-width: 1024px) 20vw, 45vw"
                    />
                  </div>
                </Reveal>

                {/* Smaller print — overlaps bottom-right of middle */}
                <Reveal
                  delay={0.22}
                  className="absolute bottom-0 right-0 z-30 w-[48%] origin-center rotate-[6deg] sm:bottom-2"
                >
                  <div className="bg-white p-2 pb-3.5 shadow-[0_10px_24px_rgba(17,17,17,0.2)] ring-1 ring-ink/8 transition-transform duration-500 hover:rotate-[4deg] md:p-2.5 md:pb-4">
                    <PhotoFrame
                      src="/images/uploads/ca3.JPG"
                      alt="馬のお手入れ体験・ふれあい"
                      aspect="card"
                      grade="documentary"
                      sizes="(min-width: 1024px) 20vw, 45vw"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Photo gallery (3:2 documentary strip) ===== */}
      <section
        className="overflow-hidden bg-cream py-14 md:py-20"
        aria-label="キャンパスフォトギャラリー"
      >
        <Reveal>
          <p className="text-center font-display text-[13px] font-semibold tracking-[0.35em] text-primary">
            DOCUMENTARY GALLERY
          </p>
          <h2 className="mt-3 text-center font-mincho text-2xl font-bold leading-snug tracking-[0.06em] text-ink md:text-3xl">
            馬たちと過ごす、バジガクの日常
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm font-normal leading-[1.8] text-ink/65">
            70% ドキュメンタリー · 20% ライフスタイル · 10% プレミアム——本物の学びを、写真で伝えます。
          </p>
        </Reveal>
        <div className="mt-10">
          <div className="flex w-max animate-marquee-reverse">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex gap-4 pr-4"
                aria-hidden={copy === 1}
              >
                {GALLERY_PHOTOS.map((photo) => (
                  <div
                    key={`${copy}-${photo.src}`}
                    className="relative h-48 w-72 shrink-0 overflow-hidden md:h-60 md:w-[22.5rem]"
                  >
                    <div className="photo-frame photo-grade-documentary relative h-full w-full">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="360px"
                        className="photo-image object-cover"
                      />
                      <div className="photo-overlay" aria-hidden />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 8. CTA ===== */}
      <CtaSection />
    </div>
  );
}
