"use client";

import Link from "next/link";
import { ArrowRight, Camera, Clock, MapPin, Sun } from "lucide-react";
import { useLang } from "@/lib/lang";
import { Reveal } from "@/components/motion";
import { PageHeader, PlaceholderNote, QuoteCard, SectionHeading } from "@/components/primitives";
import { Lotus, OmDivider, PeacockFeather } from "@/components/decor";

const aartiSlots = [
  { hi: "प्रातः आरती", en: "Morning Aarti", hiBody: "सूर्योदय के साथ [समय पुष्टि की प्रतीक्षा में]", enBody: "At sunrise [time pending confirmation]" },
  { hi: "मध्याह्न आरती", en: "Midday Aarti", hiBody: "धरती का मध्याह्न [समय पुष्टि की प्रतीक्षा में]", enBody: "At midday [time pending confirmation]" },
  { hi: "संध्या आरती", en: "Evening Aarti", hiBody: "सूर्यास्त के साथ [समय पुष्टि की प्रतीक्षा में]", enBody: "At sunset [time pending confirmation]" },
  { hi: "रात्रि आरती", en: "Night Aarti", hiBody: "रात्रि [समय पुष्टि की प्रतीक्षा में]", enBody: "At night [time pending confirmation]" },
];

export default function BankBihari() {
  const { t } = useLang();

  return (
    <>
      <PageHeader
        eyebrow={["वृन्दावन", "Vrindavan"]}
        hi="बैंक विहारी मंदिर"
        en="Banke Bihari Temple"
        leadHi="हमारे आश्रम से निकटतम — वृन्दावन का सबसे प्रसिद्ध मंदिर, १८६४ में स्थापित।"
        leadEn="The nearest temple to our ashram — Vrindavan's most celebrated, established in 1864."
      />

      {/* FACTS CARDS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-gold-500/15 bg-cream-50 p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-maroon-600 text-cream-50 shadow-md">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="font-deva text-2xl font-semibold text-maroon-700">{t("स्थान", "Location")}</h3>
              <p className="mt-3 text-[17px] leading-8 text-maroon-700/80">
                {t(
                  "वृन्दावन, उत्तर प्रदेश, भारत। हमारा आश्रम इसी मंदिर के निकट स्थित है — परिक्रमा और रथ यात्रा में सहज पहुँच।",
                  "Vrindavan, Uttar Pradesh, India. Our ashram lies right near this temple — easily within the daily parikrama and rath yatra.",
                )}
              </p>
              <a
                href="https://www.google.com/maps/search/Bank+Bihari+Temple+Vrindavan"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-700 hover:text-saffron-600"
              >
                {t("मैप में देखें", "View on Map")}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-gold-500/15 bg-cream-50 p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-maroon-600 text-cream-50 shadow-md">
                <Sun className="h-6 w-6" />
              </div>
              <h3 className="font-deva text-2xl font-semibold text-maroon-700">{t("विशेषता", "What Makes It Special")}</h3>
              <p className="mt-3 text-[17px] leading-8 text-maroon-700/80">
                {t(
                  "‘सहज समयिका’ — यहाँ मंदिर-प्रचलित रस्म के अनुसार आरती का समय धरती के सूर्य-पर्यावरण के अनुसार बदल जाता है; मूल आरती समय-सारणी सार्वजनिक रूप से विख्यात है। [वर्तमान समय-सारणी पुष्टि की प्रतीक्षा में]",
                  "‘Sahaj Samayika’ — by the temple's public practice, the aarti shifts with the natural movement of the sun; the official timetable is publicly available. [The current timings are pending confirmation]",
                )}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          <QuoteCard
            text={t(
              "यहाँ जो भक्ति-परम्परा चलती है, वही इस आश्रम की भी नींव है — नाम, भजन, भोग और भंडारे।",
              "The devotional tradition that lives here is the ground of our ashram too — the Naam, kirtan, bhog and bhandara.",
            )}
            source={t("— हरि बोल मंदिर, बैंक विहारी मंदिर के निकट", "— Hari Bol Mandir, near Banke Bihari Temple")}
            link="https://haribolmandir.org/bank-bihari"
          />
        </div>
      </section>

      {/* AARTI SCHEDULES */}
      <section className="bg-gradient-to-b from-maroon-700 to-maroon-800 py-16 text-cream-100 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <OmDivider className="mb-6" />
            <SectionHeading
              hi="आरती-समयावधी"
              en="Aarti Schedule"
              sub={["मंदिर-प्रचलित रस्म के अनुसार", "As per the temple's public practice"]}
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aartiSlots.map((a, i) => (
              <Reveal key={a.en} delay={(i % 4) * 0.1}>
                <div className="h-full rounded-2xl border border-gold-400/25 bg-maroon-600/40 p-6 backdrop-blur-sm transition-colors hover:border-gold-400/50">
                  <div className="mb-3 flex items-center gap-2 text-gold-300">
                    <Clock className="h-5 w-5" />
                    <span className="text-xs uppercase tracking-[0.25em]">[पुष्टि की प्रतीक्षा में]</span>
                  </div>
                  <h3 className="font-deva text-lg font-semibold text-gold-300">{t(a.hi, a.en)}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-cream-100/75">{t(a.hiBody, a.enBody)}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <PlaceholderNote
            className="mx-auto mt-8 max-w-2xl"
            hi="मंदिर का वर्तमान आरती-समय-सारणी [पुष्टि की प्रतीक्षा में] — पुनः मिलकर पुष्टि करें।"
            en="The temple's current aarti timetable [pending confirmation] — please cross-check before planning a visit."
          />
        </div>
      </section>

      {/* PHOTOS */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <SectionHeading
          hi="मंदिर के दृश्य"
          en="Views of the Temple"
          sub={["तस्वीरें जुड़ने पर यहाँ दिखेंगी", "Photos will appear here once shared"]}
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {[
            { hi: "मुख्य दरबार", en: "Main Darbar" },
            { hi: "बाहरी मंडप", en: "Outer Mandap" },
            { hi: "आरती का दृश्य", en: "Aarti View" },
          ].map((p, i) => (
            <Reveal key={p.en} delay={(i % 3) * 0.1}>
              <div className="relative flex aspect-[3/4] items-end overflow-hidden rounded-2xl bg-gradient-to-br from-saffron-200/60 via-cream-200 to-maroon-200/40">
                <Lotus className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 text-saffron-500/25" />
                <div className="relative w-full bg-maroon-700/85 px-3 py-2.5 text-center">
                  <div className="mb-1 flex items-center justify-center gap-1.5 text-gold-300">
                    <Camera className="h-3.5 w-3.5" />
                    <span className="text-[10px] uppercase tracking-[0.2em]">{t("तस्वीर [i]", "Photo [i]")}</span>
                  </div>
                  <p className="font-deva text-sm font-medium text-cream-100">{t(p.hi, p.en)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <PlaceholderNote
          className="mx-auto mt-8 max-w-2xl"
          hi="मंदिर की तस्वीरें [अभी नहीं हैं] — आपकी तस्वीरें मिलते ही यहाँ जुड़ेंगी।"
          en="Temple photos [not yet available] — yours will replace these placeholders."
        />
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <Reveal>
          <Lotus className="mx-auto mb-6 h-12 w-12 text-saffron-500" />
          <h2 className="font-deva text-2xl font-semibold text-maroon-700 sm:text-3xl">
            {t("आश्रम में ठहरें", "Stay at the Ashram")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-maroon-700/70">
            {t(
              "मंदिर के निकट शांत आश्रम — कमरा देखें और बुक करें।",
              "A quiet ashram right near the temple — see the rooms and book a stay.",
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron-500 to-maroon-600 px-7 py-3.5 font-semibold text-cream-50 shadow-lg shadow-saffron-500/25 transition-all hover:shadow-xl hover:shadow-saffron-500/40"
            >
              {t("कमरा बुक करें", "Book a Room")}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/vrindavan"
              className="inline-flex items-center gap-2 rounded-full border-2 border-maroon-600/30 px-7 py-3.5 font-medium text-maroon-700 transition-colors hover:border-saffron-500 hover:text-saffron-700"
            >
              {t("वृन्दावन का इतिहास", "Vrindavan's History")}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
