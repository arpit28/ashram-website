"use client";

import Link from "next/link";
import { ArrowRight, Camera, Clock, Utensils, Users, Flower2, HeartHandshake } from "lucide-react";
import { useLang } from "@/lib/lang";
import { Reveal } from "@/components/motion";
import { PageHeader, PlaceholderNote, SectionHeading } from "@/components/primitives";
import { Lotus, OmDivider } from "@/components/decor";

const photos = [
  { hi: "मंदिर", en: "Mandir" },
  { hi: "दरबार", en: "Darbar" },
  { hi: "भंडारे घर", en: "Bhandara Ghar" },
  { hi: "अतिथि-कमाए", en: "Guest Rooms" },
  { hi: "रसोइ", en: "Kitchen" },
  { hi: "आश्रम परिसर", en: "Ashram Premises" },
];

const daySlots = [
  {
    hi: "प्रातः",
    en: "Morning",
    hiBody: "प्रार्थना और साधना [समय-सारणी पुष्टि की प्रतीक्षा में]",
    enBody: "Prayer and sadhana [timings pending confirmation]",
  },
  {
    hi: "मध्याह्न",
    en: "Midday",
    hiBody: "भोजन और विश्राम [समय-सारणी पुष्टि की प्रतीक्षा में]",
    enBody: "Meal and rest [timings pending confirmation]",
  },
  {
    hi: "संध्या",
    en: "Evening",
    hiBody: "भजन और आरती [समय-सारणी पुष्टि की प्रतीक्षा में]",
    enBody: "Kirtan and aarti [timings pending confirmation]",
  },
  {
    hi: "रात्रि",
    en: "Night",
    hiBody: "शांति और विराम [समय-सारणी पुष्टि की प्रतीक्षा में]",
    enBody: "Quiet hours [timings pending confirmation]",
  },
];

const rules = [
  {
    hi: "सात्विक, शाकाहारी जीवन",
    en: "Sattvic, vegetarian life",
    hiBody: "आश्रम में सात्विक भोजन और साधना का वातावरण [वर्तमान नियम पुष्टि की प्रतीक्षा में]",
    enBody: "A setting of sattvic food and sadhana [current rules pending confirmation]",
  },
  {
    hi: "शांति का साक्षार",
    en: "Keeping the peace",
    hiBody: "आश्रम के भीतर शांति और विनम्रता [विवरण पुष्टि की प्रतीक्षा में]",
    enBody: "Quiet and reverence within the ashram [details pending confirmation]",
  },
  {
    hi: "सेवा और साधना",
    en: "Seva & sadhana",
    hiBody: "भंडारे और साधना में सहभागिता [विवरण पुष्टि की प्रतीक्षा में]",
    enBody: "Participation in bhandara and sadhana [details pending confirmation]",
  },
];

export default function Ashram() {
  const { t } = useLang();

  return (
    <>
      <PageHeader
        eyebrow={["हरि बोल मंदिर", "Hari Bol Mandir"]}
        hi="आश्रम"
        en="The Ashram"
        leadHi="वृन्दावन का एक शांत आश्रम — जहाँ भजन, भोग और भंडारे चलते हैं, जैसे १९७८ की रिकॉर्डिंग में वर्णित है।"
        leadEn="A quiet ashram in Vrindavan — where kirtan, bhog and bhandaras are still held, as recorded in the 1978 booklet."
      />

      {/* ESTABLISHED FACTS */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
        <Reveal>
          <div className="rounded-3xl border border-gold-500/15 bg-gradient-to-b from-cream-50 to-saffron-50 p-8 shadow-sm sm:p-10">
            <div className="mb-5 flex items-center gap-3">
              <Flower2 className="h-8 w-8 text-saffron-600" />
              <h2 className="font-deva text-2xl font-semibold text-maroon-700 sm:text-3xl">
                {t("आश्रम का आधार", "The Ground of the Ashram")}
              </h2>
            </div>
            <p className="text-[17px] leading-8 text-maroon-700/85 sm:text-lg sm:leading-9">
              {t(
                "हरि बोल मंदिर, वृन्दावन में — प्रभु गुंजामली जी की गोदवामी परम्परा का भाग है। गद्दी की परम्परा में दौलत रम जी उत्तराधिकारी बने। पुस्तक (१९७८) के अनुसार इसी आश्रम में भजन, भोग और भंडारे चलते हैं — जैसे पहला भंडारे १९७८ में हुआ।",
                "Hari Bol Mandir, in Vrindavan, is part of the Godavari lineage of Prabhu Gunjamali ji. In the gaddi succession, Daulat Ram ji became the successor. As recorded in the booklet (1978), kirtan, bhog and bhandaras are held in this very ashram — the first bhandara being held in 1978.",
              )}
            </p>
            <PlaceholderNote
              className="mt-6"
              hi="आश्रम की असल तस्वीरें, दैनिक समय-सारणी और परिसर के विवरण — इनके लिए पुष्टि की प्रतीक्षा में; तब तक यहाँ [पुष्टि की प्रतीक्षा में] दर्शाया गया है।"
              en="The ashram's real photos, daily timings and premises details — all pending confirmation; until then these appear as [pending confirmation]."
            />
          </div>
        </Reveal>
      </section>

      {/* A DAY IN THE LIFE (PLACEHOLDERS) */}
      <section className="bg-gradient-to-b from-maroon-700 to-maroon-800 py-16 text-cream-100 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <OmDivider className="mb-6" />
            <h2 className="font-deva text-3xl font-semibold text-gold-300 sm:text-4xl">
              {t("दिन-प्रतिदिन", "Day to Day")}
            </h2>
            <p className="mt-3 text-cream-100/70">
              {t("समय-सारणी पुष्टि की प्रतीक्षा में — पटरी तैयार है", "The day's schedule is pending confirmation — the frame is ready")}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {daySlots.map((d, i) => (
              <Reveal key={d.en} delay={(i % 4) * 0.1}>
                <div className="h-full rounded-2xl border border-gold-400/25 bg-maroon-600/40 p-6 backdrop-blur-sm transition-colors hover:border-gold-400/50">
                  <div className="mb-3 flex items-center gap-2 text-gold-300">
                    <Clock className="h-5 w-5" />
                    <span className="text-xs uppercase tracking-[0.25em]">[पुष्टि की प्रतीक्षा में]</span>
                  </div>
                  <h3 className="font-deva text-lg font-semibold text-gold-300">{t(d.hi, d.en)}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-cream-100/75">{t(d.hiBody, d.enBody)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTOS PLACEHOLDER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          hi="आश्रम के दृश्य"
          en="Views of the Ashram"
          sub={["तस्वीरें जुड़ने पर यहाँ दिखेंगी", "Photos will appear here once shared with us"]}
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {photos.map((p, i) => (
            <Reveal key={p.en} delay={(i % 6) * 0.08}>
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
          hi="आश्रम की असल तस्वीरें [अभी नहीं हैं — आपकी पहाली तस्वीरें मिलते ही यहाँ जुड़ेंगी]"
          en="The ashram's real photos [are not yet available — your set of photos will replace these placeholders]"
        />
      </section>

      {/* GUEST GUIDELINES */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <SectionHeading
          hi="अतिथि-निर्देशिका"
          en="Guest Guidelines"
          sub={["आश्रम में ठहरने के लिए", "For those staying at the ashram"]}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {rules.map((r, i) => (
            <Reveal key={r.en} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-gold-500/15 bg-cream-50 p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-saffron-500 to-maroon-600 text-cream-50 shadow-md">
                  {i === 0 ? <Utensils className="h-5 w-5" /> : i === 1 ? <Lotus className="h-5 w-5" /> : <HeartHandshake className="h-5 w-5" />}
                </div>
                <h3 className="font-deva text-lg font-semibold text-maroon-700">{t(r.hi, r.en)}</h3>
                <p className="mt-2 text-[15px] leading-7 text-maroon-700/70">{t(r.hiBody, r.enBody)}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron-500 to-maroon-600 px-7 py-3.5 font-semibold text-cream-50 shadow-lg shadow-saffron-500/25 transition-all hover:shadow-xl hover:shadow-saffron-500/40"
          >
            <Users className="h-5 w-5" />
            {t("कमरा देखें", "See Rooms")}
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
