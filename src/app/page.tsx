"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Sparkles } from "lucide-react";
import { useLang } from "@/lib/lang";
import { FadeIn, Parallax, Reveal } from "@/components/motion";
import { PlaceholderNote } from "@/components/primitives";
import { Lotus, Diya, Flute, OmDivider } from "@/components/decor";

const chapters = [
  {
    href: "/guruji/katha",
    hi: "कथा",
    en: "The Katha",
    hiBody: "प्रभु गुंजामली जी की जीवन कथा — बचपन से प्रभु भक्ति तक, अध्यायवार।",
    enBody: "The life story of Prabhu Gunjamali ji, chapter by chapter, from childhood to the highest devotion.",
  },
  {
    href: "/parampara",
    hi: "परम्परा",
    en: "The Lineage",
    hiBody: "विष्णु दास से लेकर आज तक — एक अखंड परम्परा के यम।",
    enBody: "From Vishnu Das to today — one unbroken parampara, kept alive.",
  },
  {
    href: "/vrindavan",
    hi: "वरिणदावन",
    en: "Vrindavan",
    hiBody: "क्यों वरिणदावन? भगवत भूमि की कथा और बानक विहारी के निकट हमारा आश्रम।",
    enBody: "Why Vrindavan? The land of the Bhagavata, and our ashram near Bank Bihari temple.",
  },
];

const festivals = [
  {
    hi: "बासंत पंचमी",
    en: "Basant Panchami",
    hiSub: "गुरु जी की जन्मतिथि — पूरा आश्रम सजा होता है।",
    enSub: "Guruji's birth day — the whole ashram is decorated.",
  },
  {
    hi: "भागवत पाठ",
    en: "Bhagavat Path",
    hiSub: "फ़रवरी में हर रात शोभायमान भागवद पाठ।",
    enSub: "Every evening in February, the Bhagavat is recited with devotion.",
  },
  {
    hi: "भंडारा",
    en: "Bhandara",
    hiSub: "सभी को नि:शुल्क भोजन — सेवा ही सच्ची पूजा है।",
    enSub: "Free food for all — seva is true worship.",
  },
];

export default function Home() {
  const { t } = useLang();

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[calc(100svh-68px)] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Parallax speed={0.35} className="absolute inset-0">
            <div
              className="h-[130%] w-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(255,122,26,0.28), transparent 60%), radial-gradient(ellipse 70% 55% at 25% 75%, rgba(90,15,20,0.30), transparent 65%), url(/guruji.webp)",
                backgroundSize: "cover, cover, cover",
                backgroundPosition: "center, center, center",
              }}
            />
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-r from-cream-100 via-cream-100/85 to-cream-100/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-cream-100 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <FadeIn>
              <p className="mb-4 flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-saffron-700">
                <Diya className="h-5 w-5" />
                {t("वरिणदावन, उत्तर प्रदेश", "Vrindavan, Uttar Pradesh")}
              </p>
              <h1 className="font-deva text-5xl font-semibold leading-[1.1] text-maroon-700 sm:text-6xl lg:text-7xl">
                {t("हरि बोल मंदिर", "Hari Bol Mandir")}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-maroon-700/80 sm:text-xl">
                {t(
                  "प्रभु श्री कृष्ण दास गुंजामली जी की परम्परा में एक शांत आश्रम — जहाँ नाम ही ध्येय है।",
                  "A quiet ashram in the lineage of Shri Krishna Das Gunjamali — where the Naam itself is the goal."
                )}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/rooms"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-saffron-500 to-maroon-600 px-7 py-4 text-lg font-semibold text-cream-50 shadow-lg shadow-saffron-500/25 transition-all hover:shadow-xl hover:shadow-saffron-500/40 hover:brightness-105"
                >
                  {t("कमरा बुक करें", "Book a Room")}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/guruji"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-maroon-600/30 bg-cream-50/70 px-7 py-4 text-lg font-medium text-maroon-700 backdrop-blur transition-colors hover:border-saffron-500 hover:text-saffron-700"
                >
                  {t("गुरु जी की कथा", "Guruji's Katha")}
                </Link>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.25} className="hidden lg:block">
            <div className="relative ml-auto w-[340px]">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-gold-400/40 to-saffron-400/30 blur-xl" />
              <Image
                src="/guruji.webp"
                alt="Guruji"
                width={340}
                height={420}
                priority
                className="relative aspect-[4/5] w-full rounded-[2rem] border-4 border-cream-50 object-cover shadow-2xl"
              />
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-maroon-700 px-5 py-3 shadow-xl">
                <p className="font-deva text-lg font-semibold text-gold-300">{t("गुरु के पथ पर", "In the Guru's path")}</p>
                <p className="text-sm text-cream-100/80">{t("अन्यत्र न विद्याधर्मः", "Anyatra na vidyadharmaḥ")}</p>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-maroon-700/50">
          <p className="text-xs uppercase tracking-[0.3em]">{t("नीचे स्क्रॉल करें", "Scroll")}</p>
        </div>
      </section>

      {/* KATHA / LINEAGE / VRINDAVAN TEASERS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <OmDivider className="mb-6" />
          <h2 className="font-deva text-3xl font-semibold text-maroon-700 sm:text-4xl">
            {t("कथा, परम्परा और भूमि", "Katha, Lineage & the Land")}
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {chapters.map((c, i) => (
            <Reveal key={c.href} delay={i * 0.12}>
              <Link
                href={c.href}
                className="group relative block h-full overflow-hidden rounded-3xl border border-gold-500/15 bg-gradient-to-b from-cream-50 to-saffron-50 p-7 shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-xl hover:shadow-saffron-500/10"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-maroon-600 text-cream-50 shadow-md">
                  {i === 0 ? <Sparkles className="h-6 w-6" /> : i === 1 ? <Lotus className="h-6 w-6" /> : <MapPin className="h-6 w-6" />}
                </div>
                <h3 className="font-deva text-2xl font-semibold text-maroon-700">{t(c.hi, c.en)}</h3>
                <p className="mt-3 text-[16px] leading-7 text-maroon-700/70">{t(c.hiBody, c.enBody)}</p>
                <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-700">
                  {t("पढ़ें", "Read")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FESTIVALS STRIP */}
      <section className="bg-gradient-to-b from-maroon-700 to-maroon-800 py-16 text-cream-100 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-deva text-3xl font-semibold text-gold-300 sm:text-4xl">
              {t("आश्रम की उत्सव-कथाएँ", "Festivals of the Ashram")}
            </h2>
            <p className="mt-3 text-cream-100/70">{t("साल भर की दिवस-शुभ घटनाएँ", "The year's auspicious observances")}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {festivals.map((f, i) => (
              <Reveal key={f.en} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-gold-400/25 bg-maroon-600/40 p-6 backdrop-blur-sm transition-colors hover:border-gold-400/50">
                  <div className="mb-3 flex items-center gap-2 text-gold-300">
                    <CalendarDays className="h-5 w-5" />
                    <span className="text-xs uppercase tracking-[0.25em]">{t("तिथि बाद में जुड़ेगी", "Dates to be added")}</span>
                  </div>
                  <h3 className="font-deva text-xl font-semibold text-cream-50">{t(f.hi, f.en)}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-cream-100/75">{t(f.hiSub, f.enSub)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ASHRAM GALLERY PLACEHOLDER */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <div className="rounded-[2rem] border border-gold-500/15 bg-cream-50 p-8 shadow-sm sm:p-12">
            <div className="mb-6 flex items-center gap-3">
              <Flute className="h-10 w-16 text-saffron-600" />
              <h2 className="font-deva text-2xl font-semibold text-maroon-700 sm:text-3xl">
                {t("आश्रम के दृश्य", "Views of the Ashram")}
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {["मंदिर (mandir)", "दरबार (darbar)", "भंडारा घर (bhandara ghar)", "आश्रम परिसर (premises)"].map((label, i) => (
                <div
                  key={label}
                  className="relative flex aspect-[3/4] items-end overflow-hidden rounded-2xl bg-gradient-to-br from-saffron-200/60 via-cream-200 to-maroon-200/40"
                >
                  <Lotus className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-saffron-500/25" />
                  <p className="relative w-full bg-maroon-700/85 px-3 py-2 text-center text-xs font-medium text-cream-100">
                    {label}
                    <span className="ml-1 text-gold-300">{`[photo ${i + 1}]`}</span>
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <PlaceholderNote
                hi="यह तस्वीरें अभी नहीं हैं — आश्रम की असल तस्वीरें मिलते ही यहाँ जुड़ेंगी।"
                en="Photos to be added — real photos of the ashram will replace these once shared."
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-4 pb-24 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-saffron-500 via-saffron-600 to-maroon-600 p-10 text-center shadow-2xl sm:p-14">
            <Lotus className="absolute -left-10 -top-10 h-44 w-44 text-cream-50/10" />
            <Lotus className="absolute -bottom-10 -right-10 h-44 w-44 text-cream-50/10" />
            <h2 className="relative font-deva text-3xl font-semibold text-cream-50 sm:text-4xl">
              {t("आश्रम में ठहरें", "Stay at the Ashram")}
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg leading-8 text-cream-100/90">
              {t(
                "प्रभु के भक्ति-भूमी में अपनी आत्मा को साधने का अवसर पाएँ। सादर, साधन और सेवा — यही हमारा स्वागत है।",
                "Spend time in this land of devotion. Simplicity, quietness, and seva are our welcome."
              )}
            </p>
            <Link
              href="/rooms"
              className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-cream-50 px-8 py-4 text-lg font-semibold text-maroon-700 shadow-lg transition-transform hover:scale-[1.03]"
            >
              {t("कमरा देखें", "See Rooms")}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
