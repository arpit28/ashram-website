"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, HeartHandshake } from "lucide-react";
import { useLang } from "@/lib/lang";
import { Reveal } from "@/components/motion";
import { PlaceholderNote, QuoteCard } from "@/components/primitives";
import { Lotus, OmDivider, PeacockFeather } from "@/components/decor";

const paths = [
  {
    href: "/guruji/katha",
    icon: BookOpen,
    hi: "जीवन कथा",
    en: "Life Story",
    hiBody: "छिंदवाड़ा से वृन्दावन तक — जन्म, दृष्टि, तप और विरासत, अध्याय-दर-अध्याय।",
    enBody: "From Chhindwada to Vrindavan — birth, the vision, the tapas and the legacy, chapter by chapter.",
  },
  {
    href: "/parampara",
    icon: BookOpen,
    hi: "परम्परा",
    en: "The Lineage",
    hiBody: "दिल्ली, मलताण, कमरिलिया से वृन्दावन तक — लगभग २०० वर्षों की गोदवामी श्रृंखला।",
    enBody: "From Delhi, Multan and Kamriya to Vrindavan — the Godavari chain of some 200 years.",
  },
  {
    href: "/upadesh",
    icon: HeartHandshake,
    hi: "उपदेश",
    en: "Teachings",
    hiBody: "भक्ति, सेवा और नाम — गुरु जी के प्रमुख उपदेश, वाक्य-दर-वाक्य।",
    enBody: "Devotion, service and the Naam — Guruji's core teachings, word by word.",
  },
];

export default function Guruji() {
  const { t } = useLang();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="/guruji.webp"
            alt=""
            className="h-full w-full object-cover opacity-20"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cream-100/70 via-maroon-700/60 to-maroon-800" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 text-cream-50 sm:px-6 sm:py-28 lg:grid-cols-[1fr_380px]">
          <div>
            <Reveal>
              <p className="mb-4 flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-gold-300">
                <PeacockFeather className="h-8 w-8" />
                {t("वृन्दावन के प्रभु सेवाधारी", "One who served the Lord in Vrindavan")}
              </p>
              <h1 className="font-deva text-5xl font-semibold leading-[1.1] sm:text-6xl">
                {t("गुरु जी", "Guruji")}
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-8 text-cream-100/85">
                {t(
                  "प्रभु गुंजामली जी — छिंदवाड़ा के इलाके से आए, ‘श्री कृष्ण दास’ के नाम से जन्मे, और वृन्दावन में प्रभु-भक्ति की राह चली।",
                  "Prabhu Gunjamali ji — born in the Chhindwada region as ‘Shri Krishna Das’, they walked the path of devotion to the Lord in Vrindavan."
                )}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <PlaceholderNote
                className="mt-8 bg-maroon-600/40 text-cream-100/85"
                hi="जन्म सदी — पुस्तक के संबंधित पन्ने अस्पष्ट हैं; पुष्टि होने तक साइट पर कोई सदी नहीं लिखी गई है।"
                en="Century of birth — the booklet pages are faded; no century is printed on the site until it is confirmed."
                items={[
                  t("जन्म सदी — [पुष्टि की प्रतीक्षा में]", "Century of birth — [pending confirmation]"),
                  t("बचपन के घटनाक्रम — [पुष्टि की प्रतीक्षा में]", "Childhood events — [pending confirmation]"),
                ]}
              />
            </Reveal>
          </div>

          <Reveal delay={0.2} className="justify-self-center lg:justify-self-end">
            <div className="relative w-[280px] sm:w-[340px]">
              <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-gold-400/50 to-saffron-400/40 blur-xl" />
              <Image
                src="/guruji.webp"
                alt="Guruji"
                width={340}
                height={420}
                priority
                className="relative aspect-[4/5] w-full rounded-[2rem] border-4 border-cream-50/90 object-cover shadow-2xl"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTRO BLOCK */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <div className="text-center">
            <OmDivider className="mb-6" />
            <h2 className="font-deva text-3xl font-semibold text-maroon-700 sm:text-4xl">
              {t("जानिए", "Know")}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-3xl border border-gold-500/15 bg-gradient-to-b from-cream-50 to-saffron-50 p-8 shadow-sm sm:p-10">
            <p className="text-lg leading-9 text-maroon-700/85">
              {t(
                "प्रभु गुंजामली जी की कथा लगभग २०० वर्षों की गोदवामी परम्परा का ही भाग है — दिल्ली के परमानन्द से लेकर वृन्दावन तक। गद्दी की परम्परा में दौलत रम जी उत्तराधिकारी बने; इसी आश्रम में आज भी भजन, भोग और भंडारे चलते हैं, जैसे पुस्तक (१९७८) में वर्णित है।",
                "The katha of Prabhu Gunjamali ji is part of a Godavari lineage of some 200 years — from Paramanand of Delhi to Vrindavan. In the gaddi succession, Daulat Ram ji became the successor; in this very ashram, kirtan, bhog and bhandaras are still held, as recorded in the booklet (1978)."
              )}
            </p>
            <PlaceholderNote
              className="mt-6"
              hi="यह परिचय पुस्तक ‘प्रभु गुंजामली का जीवन परिचय’ (गोस्वामी कृष्णानन्द) पर आधारित है; अस्पष्ट विवरण [पुष्टि की प्रतीक्षा में] दर्शाए गए हैं।"
              en="This introduction is based on the booklet ‘Prabhu Gunjamali ka Jeevan Parichay’ (Goswami Krishnanand); faded details are marked [pending confirmation]."
            />
          </div>
        </Reveal>
      </section>

      {/* PATHS CARDS */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {paths.map((p, i) => (
            <Reveal key={p.href} delay={i * 0.12}>
              <Link
                href={p.href}
                className="group flex h-full flex-col rounded-3xl border border-gold-500/15 bg-cream-50 p-7 shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-xl hover:shadow-saffron-500/10"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-maroon-600 text-cream-50 shadow-md">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="font-deva text-2xl font-semibold text-maroon-700">{t(p.hi, p.en)}</h3>
                <p className="mt-3 flex-1 text-[16px] leading-7 text-maroon-700/70">{t(p.hiBody, p.enBody)}</p>
                <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-700">
                  {t("पढ़ें", "Read")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CLOSING QUOTE */}
      <section className="bg-gradient-to-b from-cream-100 to-cream-200 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <QuoteCard
            text={t(
              "‘…मेरी शरण आ, मैं तेरा सब पापी से मुक्त कर दूँगा’ — और समापन: ‘हिर अंत, हिर कथा अंतसा। शांति, शांति, शांति’।",
              "‘…Come to My shelter; I shall free you of all your sins’ — and the closing: ‘Hir ant, hir katha antasa. Shanti, shanti, shanti’."
            )}
            source={t("— पुस्तक ‘प्रभु गुंजामली का जीवन परिचय’ में उद्धृत", "— Quoted in the booklet ‘Prabhu Gunjamali ka Jeevan Parichay’")}
            link="https://haribolmandir.org/guruji"
          />
        </div>
      </section>

      {/* CTA TO KATHA */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-saffron-500 via-saffron-600 to-maroon-600 p-10 text-center shadow-2xl sm:p-14">
            <Lotus className="absolute -left-10 -top-10 h-44 w-44 text-cream-50/10" />
            <h2 className="relative font-deva text-3xl font-semibold text-cream-50 sm:text-4xl">
              {t("अब कथा पढ़ें", "Read the Katha now")}
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg leading-8 text-cream-100/90">
              {t(
                "गुरु जी की जीवन कथा — अध्याय-दर-अध्याय, कथा के क्षणों के साथ।",
                "Guruji's life story — chapter by chapter, with the moments of the katha."
              )}
            </p>
            <Link
              href="/guruji/katha"
              className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-cream-50 px-8 py-4 text-lg font-semibold text-maroon-700 shadow-lg transition-transform hover:scale-[1.03]"
            >
              {t("कथा शुरू करें", "Start the Katha")}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
