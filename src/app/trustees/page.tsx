"use client";

import Link from "next/link";
import { ArrowRight, Camera, Users } from "lucide-react";
import { useLang } from "@/lib/lang";
import { Reveal } from "@/components/motion";
import { PageHeader, PlaceholderNote } from "@/components/primitives";
import { Lotus, OmDivider, PeacockFeather } from "@/components/decor";

const cards = [
  { nameHi: "", nameEn: "", roleHi: "प्राचीनक", roleEn: "Chairperson" },
  { nameHi: "", nameEn: "", roleHi: "उपाध्यक्ष", roleEn: "Vice-chairperson" },
  { nameHi: "", nameEn: "", roleHi: "सचिव", roleEn: "Secretary" },
  { nameHi: "", nameEn: "", roleHi: "खज़ानादार", roleEn: "Treasurer" },
  { nameHi: "", nameEn: "", roleHi: "प्रेषा", roleEn: "Trustee" },
  { nameHi: "", nameEn: "", roleHi: "प्रेषा", roleEn: "Trustee" },
  { nameHi: "संजय खुराना", nameEn: "Sanjay Khurana", roleHi: "प्रेषा", roleEn: "Trustee" },
  { nameHi: "अशोक खुराना", nameEn: "Ashok Khurana", roleHi: "प्रेषा", roleEn: "Trustee" },
  { nameHi: "राज कुमार खुराना", nameEn: "Raj Kumar Khurana", roleHi: "प्रेषा", roleEn: "Trustee" },
];

export default function Trustees() {
  const { t } = useLang();

  return (
    <>
      <PageHeader
        eyebrow={["हरि बोल मंदिर", "Hari Bol Mandir"]}
        hi="नियामक सभा"
        en="Trustees"
        leadHi="आश्रम की सेवा-परिक्रमा संभालने वाली नियामक सभा के सदस्य।"
        leadEn="The members of the trustee committee who steward the ashram's service."
      />

      <PlaceholderNote
        className="mx-auto mt-10 max-w-3xl px-4"
        hi="ध्यान दें: सदस्यों के नाम, भूमिकाएँ और तस्वीरें [पुष्टि की प्रतीक्षा में] हैं — आपसे प्राप्त होने पर यहाँ जुड़ेंगी। तब तक यहाँ भूमिका के पटरी दर्शाए गए हैं।"
        en="Note: the members' names, roles and photos are [pending confirmation] — they will be placed here once shared. Until then, only the role frames are shown."
      />

      {/* CARDS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={i} delay={(i % 3) * 0.1}>
              <div className="group h-full rounded-3xl border border-gold-500/15 bg-cream-50 p-7 text-center shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-xl hover:shadow-saffron-500/10">
                <div className="relative mx-auto mb-5 h-28 w-28">
                  <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-gold-400/40 to-saffron-400/30 blur-lg" />
                  <div className="relative flex h-full w-full items-center justify-center rounded-full border-4 border-cream-50 bg-gradient-to-br from-saffron-200/80 via-cream-100 to-maroon-200/60">
                    <Lotus className="h-12 w-12 text-saffron-500/40" />
                  </div>
                </div>
                <div className="mb-1 flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.25em] text-saffron-700/70">
                  <Camera className="h-3.5 w-3.5" />
                  {t("तस्वीर [पुष्टि की प्रतीक्षा में]", "Photo [pending]")}
                </div>
                <h3 className="font-deva text-xl font-semibold text-maroon-700">
                  {c.nameHi ? c.nameHi : t("नाम — पुष्टि की प्रतीक्षा में", "Name — pending")}
                </h3>
                {c.nameHi && (
                  <p className="mt-1 text-sm text-maroon-700/60">{t(c.roleHi, c.roleEn)}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-gradient-to-b from-maroon-700 to-maroon-800 py-16 text-cream-100 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <OmDivider className="mb-6" />
          <PeacockFeather className="mx-auto mb-4 h-10 w-10 text-gold-300" />
          <h2 className="font-deva text-2xl font-semibold text-gold-300 sm:text-3xl">
            {t("सदस्यों का विवरण भेजें", "Share the members' details")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-cream-100/80">
            {t(
              "नाम, भूमिका और तस्वीरें भेजें — यहाँ तुरंत जुड़ेंगी।",
              "Share the names, roles and photos and they will appear here right away.",
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron-500 to-saffron-700 px-7 py-3.5 font-semibold text-cream-50 shadow-lg transition-all hover:shadow-xl"
            >
              <Users className="h-5 w-5" />
              {t("संपर्क करें", "Contact Us")}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/ashram"
              className="inline-flex items-center gap-2 rounded-full border-2 border-cream-100/40 px-7 py-3.5 font-medium text-cream-100 transition-colors hover:border-gold-400 hover:text-gold-300"
            >
              {t("आश्रम जानें", "About the Ashram")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
