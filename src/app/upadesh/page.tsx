"use client";

import Link from "next/link";
import { ArrowRight, HeartHandshake, Sparkles } from "lucide-react";
import { useLang } from "@/lib/lang";
import { Reveal } from "@/components/motion";
import { PageHeader, PlaceholderNote, QuoteCard } from "@/components/primitives";
import { Lotus, OmDivider } from "@/components/decor";

const pendingCards = [
  {
    hi: "भक्ति",
    en: "Bhakti",
    hiBody: "गुरु जी के भक्ति-संबंधी उपदेश [अनुवादित/मूल पाठ आपसे प्राप्त होने पर यहाँ जुड़ेगा]",
    enBody: "Guruji's teachings on devotion [the text will be placed here once shared with us]",
  },
  {
    hi: "सेवा",
    en: "Seva",
    hiBody: "सेवा-संबंधी उपदेश — भंडारे और साधना की बातें [मूल पाठ की प्रतीक्षा में]",
    enBody: "Teachings on service — bhandara and sadhana [awaiting the text]",
  },
  {
    hi: "नाम",
    en: "The Naam",
    hiBody: "नाम और भजन पर गुरु जी के बोल [मूल पाठ की प्रतीक्षा में]",
    enBody: "Guruji's words on the Naam and kirtan [awaiting the text]",
  },
];

export default function Upadesh() {
  const { t } = useLang();

  return (
    <>
      <PageHeader
        eyebrow={["गुरु जी", "Guruji"]}
        hi="उपदेश"
        en="Teachings"
        leadHi="भक्ति, सेवा और नाम — गुरु जी के वाक्य, जिन्हें आप सहज-जगह पर साझा कर सकें।"
        leadEn="Words on devotion, service and the Naam — to be carried and shared wherever they are needed."
        image="/guruji.webp"
      />

      <PlaceholderNote
        className="mx-auto mt-10 max-w-3xl px-4"
        hi="ध्यान दें: यहाँ जो वाक्य अभी नहीं हैं, उन्हें [प्रतीक्षा में] दर्शाया गया है — गुरु जी के मूल उपदेश का पाठ आपसे मिलने पर इन कार्ड में जुड़ेगा। नीचे के वाक्य पुस्तक ‘प्रभु गुंजामली का जीवन परिचय’ में उद्धृत हैं।"
        en="Note: where a teaching's text is not yet available, it is shown as [pending] — the original words will be placed in these cards once shared with us. The verses below are quoted from the booklet ‘Prabhu Gunjamali ka Jeevan Parichay’."
      />

      {/* QUOTES FROM THE BOOKLET */}
      <section className="mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <OmDivider className="mb-6" />
          <h2 className="font-deva text-3xl font-semibold text-maroon-700 sm:text-4xl">
            {t("पुस्तक से वाक्य", "Verses from the Booklet")}
          </h2>
          <p className="mt-3 text-maroon-700/70">
            {t("हरेक वाक्य के नीचे व्हाट्सएप-आइकन से साझा करें", "Share any verse via the WhatsApp icon below it")}
          </p>
        </div>

        <Reveal>
          <QuoteCard
            text={t(
              "‘…मेरी शरण आ, मैं तेरा सब पापी से मुक्त कर दूँगा’",
              "‘…Come to My shelter; I shall free you of all your sins’",
            )}
            source={t(
              "— भगवद गीता का वचन, पुस्तक ‘प्रभु गुंजामली का जीवन परिचय’ में उद्धृत",
              "— A Gita verse quoted in the booklet ‘Prabhu Gunjamali ka Jeevan Parichay’",
            )}
            link="https://haribolmandir.org/upadesh"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <QuoteCard
            text={t(
              "‘हिर अंत, हिर कथा अंतसा। शांति, शांति, शांति’",
              "‘Hir ant, hir katha antasa. Shanti, shanti, shanti’",
            )}
            source={t(
              "— पुस्तक का समापन",
              "— The closing of the booklet",
            )}
            link="https://haribolmandir.org/upadesh"
          />
        </Reveal>
      </section>

      {/* PENDING TEACHING CARDS */}
      <section className="bg-gradient-to-b from-maroon-700 to-maroon-800 py-20 text-cream-100 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-deva text-3xl font-semibold text-gold-300 sm:text-4xl">
              {t("अन्य उपदेश", "More Teachings")}
            </h2>
            <p className="mt-3 text-cream-100/70">
              {t("ये स्थान तैयार हैं — मूल पाठ मिलते ही भरे जाएँगे", "These cards are ready to be filled as the original text is shared")}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pendingCards.map((c, i) => (
              <Reveal key={c.en} delay={(i % 3) * 0.1}>
                <div className="flex h-full flex-col rounded-2xl border border-gold-400/25 bg-maroon-600/40 p-6 backdrop-blur-sm transition-colors hover:border-gold-400/50">
                  <div className="mb-3 flex items-center gap-2 text-gold-300">
                    {i === 0 ? <HeartHandshake className="h-5 w-5" /> : i === 1 ? <Sparkles className="h-5 w-5" /> : <Lotus className="h-5 w-5" />}
                    <span className="text-xs uppercase tracking-[0.25em]">[पुष्टि की प्रतीक्षा में]</span>
                  </div>
                  <h3 className="font-deva text-xl font-semibold text-gold-300">{t(c.hi, c.en)}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-7 text-cream-100/70">{t(c.hiBody, c.enBody)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <Reveal>
          <Lotus className="mx-auto mb-6 h-12 w-12 text-saffron-500" />
          <h2 className="font-deva text-2xl font-semibold text-maroon-700 sm:text-3xl">
            {t("पूरा परिचय, कथा में", "The full story, in the Katha")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-maroon-700/70">
            {t(
              "उपदेशों का आधार जानने के लिए गुरु जी की जीवन-कथा और परम्परा पढ़ें।",
              "To understand the ground of these teachings, read Guruji's katha and the lineage.",
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/guruji/katha"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron-500 to-maroon-600 px-7 py-3.5 font-semibold text-cream-50 shadow-lg shadow-saffron-500/25 transition-all hover:shadow-xl hover:shadow-saffron-500/40"
            >
              {t("कथा पढ़ें", "Read the Katha")}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/parampara"
              className="inline-flex items-center gap-2 rounded-full border-2 border-maroon-600/30 px-7 py-3.5 font-medium text-maroon-700 transition-colors hover:border-saffron-500 hover:text-saffron-700"
            >
              {t("परम्परा", "Lineage")}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
