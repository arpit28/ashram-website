"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Sparkles, BookOpen } from "lucide-react";
import { useLang } from "@/lib/lang";
import { Reveal, FadeIn } from "@/components/motion";
import { PageHeader, PlaceholderNote } from "@/components/primitives";
import { Lotus, OmDivider, PeacockFeather } from "@/components/decor";

const facts = [
  {
    hi: "भक्ति-भूमि",
    en: "The Land of Devotion",
    hiBody:
      "वृन्दावन को संस्कृति में ‘भक्ति-भूमि’ कहा जाता है — परम्परा के अनुसार यहीं भगवान श्री कृष्ण की बाल-लीलाएँ हुईं।",
    enBody:
      "Vrindavan is known in the tradition as the ‘land of devotion’ — it is believed that the childhood leelas of Shri Krishna took place here.",
  },
  {
    hi: "बाल-लिलाओं की भूमि",
    en: "Land of the Leelas",
    hiBody:
      "परम्परा के अनुसार श्री कृष्ण ने यहाँ बचपन बिताया — यमुना, वृंदावन-वन और नरमनहर की कथाएँ इसी से जुड़ी हैं।",
    enBody:
      "As tradition holds, Shri Krishna spent his childhood here — the Yamuna, the Vrindavan woods and Naramana are all bound to this story.",
  },
  {
    hi: "गीता-गोविंद की भूमि",
    en: "The Bhoomi of Gita Govinda",
    hiBody:
      "पाँचवें शताब्दी के रवींद्र-कवि जयदेव ने ‘गीता-गोविंद’ में व्रज और वृन्दावन की लीलाएँ गीत में पिरोईं — इसने आधुनिक भक्ति-परम्परा का नींव रखा।",
    enBody:
      "In the 15th century, the poet Jayadeva wove the leelas of Vraja and Vrindavan into ‘Gita Govinda’ — a pillar of the devotional tradition that follows.",
  },
  {
    hi: "आधुनिक मंदिर-परंपरा",
    en: "The Modern Temple Tradition",
    hiBody:
      "१८वें-१९वें शताब्दी में मंदिरों की परंपरा बनी; सबसे प्रसिद्ध में से एक — बैंक विहारी मंदिर, १८६४ में स्थापित, जहाँ ‘सहज समयिका’ की आरती के नाम से विख्यात है।",
    enBody:
      "The temple tradition took shape in the 18th–19th centuries; among the most well-known is the Banke Bihari temple, established in 1864, celebrated for its ‘Sahaj Samayika’ aarti.",
  },
];

export default function Vrindavan() {
  const { t } = useLang();

  return (
    <>
      <PageHeader
        eyebrow={["भक्ति-भूमि", "Land of Devotion"]}
        hi="वृन्दावन"
        en="Vrindavan"
        leadHi="वृन्दावन के इतिहास — परम्परा में बनी, सार्वजनिक-स्रोतों से जोड़ने वाली कहानियाँ।"
        leadEn="The history of Vrindavan — the story, as the tradition holds, grounded in public records."
      />

      <PlaceholderNote
        className="mx-auto mt-10 max-w-3xl px-4"
        hi="ध्यान दें: यहाँ जो विवरण है, वह परम्परा और सार्वजनिक-स्रोतों (सामान्य इतिहास) पर आधारित है — आश्रम या पुस्तक से नहीं। विशिष्ट तथ्य पुष्टि की प्रतीक्षा में दर्शाए गए हैं।"
        en="Note: the details below rest on tradition and public records (general history), not on the ashram's booklet. Particular claims are marked [pending confirmation]."
      />

      {/* FACTS CARDS */}
      <section className="mx-auto max-w-5xl space-y-8 px-4 py-16 sm:px-6 sm:py-20">
        {facts.map((f, i) => (
          <Reveal key={f.en} delay={i * 0.05}>
            <div className="flex gap-6 rounded-3xl border border-gold-500/15 bg-cream-50 p-7 shadow-sm sm:gap-8 sm:p-9">
              <div className="hidden flex-none sm:flex">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-maroon-600 text-cream-50 shadow-md">
                  <Sparkles className="h-6 w-6" />
                </div>
              </div>
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-saffron-700">
                  <MapPin className="h-3.5 w-3.5" />
                  {t("परम्परा व सार्वजनिक इतिहास", "Tradition & public history")}
                </div>
                <h2 className="font-deva text-2xl font-semibold text-maroon-700 sm:text-3xl">{t(f.hi, f.en)}</h2>
                <p className="mt-3 text-[17px] leading-8 text-maroon-700/80 sm:text-lg sm:leading-9">{t(f.hiBody, f.enBody)}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* ASHRAM IN VRINDAVAN */}
      <section className="bg-gradient-to-b from-maroon-700 to-maroon-800 py-20 text-cream-100 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <OmDivider className="mb-6" />
          <PeacockFeather className="mx-auto mb-4 h-10 w-10 text-gold-300" />
          <h2 className="font-deva text-3xl font-semibold text-gold-300 sm:text-4xl">
            {t("आश्रम, वृन्दावन में", "The Ashram, in Vrindavan")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-cream-100/80">
            {t(
              "हरि बोल मंदिर, बैंक विहारी मंदिर के निकट स्थित है — जहाँ गोदवामी परम्परा का आधार बना, वृन्दावन की ही शान्त भूमि में।",
              "Hari Bol Mandir lies near the Banke Bihari temple — in the same quiet land where the Godavari lineage took root.",
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/bank-bihari"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron-500 to-saffron-700 px-7 py-3.5 font-semibold text-cream-50 shadow-lg transition-all hover:shadow-xl"
            >
              <MapPin className="h-5 w-5" />
              {t("बैंक विहारी मंदिर जानें", "About Banke Bihari")}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/ashram"
              className="inline-flex items-center gap-2 rounded-full border-2 border-cream-100/40 px-7 py-3.5 font-medium text-cream-100 transition-colors hover:border-gold-400 hover:text-gold-300"
            >
              <BookOpen className="h-5 w-5" />
              {t("आश्रम का परिचय", "About the Ashram")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
