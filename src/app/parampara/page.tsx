"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Quote } from "lucide-react";
import { useLang } from "@/lib/lang";
import { Reveal, FadeIn } from "@/components/motion";
import { PageHeader, PlaceholderNote } from "@/components/primitives";
import { Lotus, OmDivider, PeacockFeather } from "@/components/decor";

gsap.registerPlugin(ScrollTrigger);

type LinkItem = {
  id: string;
  no: string;
  hi: string;
  en: string;
  placeHi?: string;
  placeEn?: string;
  roleHi: string;
  roleEn: string;
  bodyHi: string;
  bodyEn: string;
  cta?: string;
  ctaHi?: string;
  ctaEn?: string;
};

const lineage: LinkItem[] = [
  {
    id: "paramanand",
    no: "०१",
    hi: "गोस्वामी परमानन्द",
    en: "Goswami Paramanand",
    placeHi: "दिल्ली",
    placeEn: "Delhi",
    roleHi: "गोदवामी परम्परा के संरक्षक",
    roleEn: "Keeper of the Godavari lineage",
    bodyHi: "दिल्ली में स्थापित परम्परा के गोस्वामी [विस्तृत जीवन-विवरण पुस्तक के स्कैन में अस्पष्ट — पुष्टि की प्रतीक्षा में]",
    bodyEn: "The lineage's goswami, based in Delhi [full life details are faded in the booklet scans — pending confirmation]",
  },
  {
    id: "tulsi-das",
    no: "०२",
    hi: "गोस्वामी तुलसीदास",
    en: "Goswami Tulsidas",
    placeHi: "मलताण",
    placeEn: "Multan",
    roleHi: "गोदवामी परम्परा के संरक्षक",
    roleEn: "Keeper of the Godavari lineage",
    bodyHi: "मलताण से सम्बद्ध गोस्वामी [जन्म-काल और रचनाओं का विवरण पुष्टि की प्रतीक्षा में]",
    bodyEn: "The goswami associated with Multan [birth era and works pending confirmation]",
  },
  {
    id: "jayadev",
    no: "०३",
    hi: "गोस्वामी जयदेव",
    en: "Goswami Jayadev",
    placeHi: "कमरिलिया",
    placeEn: "Kamriya",
    roleHi: "'आरती' के रचयिता",
    roleEn: "Composer of the 'Aarti'",
    bodyHi: "कमरिलिया के गोस्वामी, जिन्होंने प्रसिद्ध 'आरती' की रचना की।",
    bodyEn: "The goswami of Kamriya, who composed the famed 'Aarti'.",
  },
  {
    id: "raghunath-lal",
    no: "०४",
    hi: "गोस्वामी रघुनाथ लाल",
    en: "Goswami Raghunath Lal",
    roleHi: "गोदवामी परम्परा के संरक्षक",
    roleEn: "Keeper of the Godavari lineage",
    bodyHi: "परम्परा के अगले कड़ी [स्थान और सेवा का विवरण पुष्टि की प्रतीक्षा में]",
    bodyEn: "The next link of the lineage [place and service pending confirmation]",
  },
  {
    id: "bahadur",
    no: "०५",
    hi: "बहादुर गोदवामी",
    en: "Bahadur Goswami",
    roleHi: "गोदवामी परम्परा के संरक्षक",
    roleEn: "Keeper of the Godavari lineage",
    bodyHi: "परम्परा के पालनहार [विवरण पुस्तक के स्कैन में अस्पष्ट — पुष्टि की प्रतीक्षा में]",
    bodyEn: "Guardian of the lineage [details faded in the booklet scans — pending confirmation]",
  },
  {
    id: "gunjamali",
    no: "०६",
    hi: "प्रभु गुंजामली जी",
    en: "Prabhu Gunjamali Ji",
    placeHi: "वृन्दावन",
    placeEn: "Vrindavan",
    roleHi: "हमारे गुरुदेव",
    roleEn: "Our Guruji",
    bodyHi: "छिंदवाड़ा इलाके से आए, वृन्दावन में प्रभु सेवा की राह चली। पूरी जीवन-कथा अध्यायवार पढ़ें।",
    bodyEn: "From the Chhindwada region, walking the path of the Lord's service in Vrindavan. Read the full katha, chapter by chapter.",
    cta: "/guruji/katha",
    ctaHi: "जीवन कथा पढ़ें",
    ctaEn: "Read the katha",
  },
  {
    id: "daulat-ram",
    no: "०७",
    hi: "दौलत रम",
    en: "Daulat Ram",
    roleHi: "गद्दी के उत्तराधिकारी",
    roleEn: "Successor of the gaddi",
    bodyHi: "गद्दी की परम्परा में दौलत रम जी उत्तराधिकारी बने।",
    bodyEn: "In the gaddi lineage, Daulat Ram ji became the successor.",
  },
];

export default function Parampara() {
  const { t } = useLang();
  const [open, setOpen] = useState<string>("gunjamali");
  const railRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      if (railRef.current) {
        gsap.to(railRef.current, {
          scaleY: 1,
          transformOrigin: "top",
          scrollTrigger: {
            trigger: railRef.current.parentElement,
            start: "top 70%",
            end: "bottom 30%",
            scrub: 0.6,
          },
        });
      }
      gsap.utils.toArray<HTMLElement>("[data-link]").forEach((el) => {
        gsap.from(
          el,
          {
            opacity: 0,
            x: -32,
            scrollTrigger: { trigger: el, start: "top 82%", once: true },
            duration: 0.7,
            ease: "power2.out",
          }
        );
      });
    });
    return () => ctx.revert();
  }, [reduce]);

  const shareClosing = async () => {
    const text = `${t("हिर अंत, हिर कथा अंतसा — शांति, शांति, शांति", "Hir ant, hir katha antasa — Shanti, shanti, shanti")}\n${window.location.href}`;
    try {
      await navigator.clipboard.writeText(text);
      alert(t("कोट कॉपी हो गया — WhatsApp में भेजें", "Quote copied — paste into WhatsApp"));
    } catch {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  };

  return (
    <>
      <PageHeader
        eyebrow={[t("गोदवामी परम्परा", "The Godavari Lineage"), "Unbroken Chain"]}
        hi="परम्परा"
        en="The Lineage"
        leadHi="लगभग २०० वर्षों की गोदवामी परम्परा — दिल्ली, मलताण, कमरिलिया से वृन्दावन तक, भजन और भक्ति की अखंड श्रृंखला।"
        leadEn="A Godavari lineage of some 200 years — from Delhi, Multan and Kamriya to Vrindavan, an unbroken chain of kirtan and devotion."
      />

      <PlaceholderNote
        className="mx-auto mt-10 max-w-3xl px-4"
        hi="ध्यान दें: परम्परा के नाम पुस्तक 'प्रभु गुंजामली का जीवन परिचय' पर आधारित हैं। कुछ विवरण स्कैन में अस्पष्ट हैं — ऐसे स्थान पर [पुष्टि की प्रतीक्षा में] दर्शाया गया है।"
        en="Note: the lineage names are from the booklet 'Prabhu Gunjamali ka Jeevan Parichay'. Some details are faded in the scans — such places are marked [pending confirmation]."
      />

      {/* LINEAGE TIMELINE */}
      <section className="relative py-20 sm:py-24">
        <PeacockFeather className="pointer-events-none absolute left-4 top-16 h-44 w-44 text-saffron-500/10 sm:h-56 sm:w-56" />
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-saffron-700">
              {t("श्रृंखला की कड़ियाँ", "The Links of the Chain")}
            </p>
            <p className="mt-3 text-maroon-700/60">{t("नाम पर टैप करें — विवरण खोलने के लिए", "Tap a name to open its details")}</p>
          </Reveal>

          <div className="relative flex gap-6 sm:gap-8">
            {/* Progress rail */}
            <div className="relative w-1 flex-none rounded-full bg-gold-500/20" aria-hidden="true">
              <div
                ref={railRef}
                className="absolute inset-0 origin-top scale-y-0 rounded-full bg-gradient-to-b from-saffron-500 to-gold-500"
              />
            </div>

            <div className="flex-1 space-y-4">
              {lineage.map((l) => {
                const isOpen = open === l.id;
                return (
                  <article key={l.id} data-link className="relative">
                    <button
                      onClick={() => setOpen(isOpen ? "" : l.id)}
                      aria-expanded={isOpen}
                      className={`flex w-full items-center gap-4 rounded-3xl border px-5 py-5 text-left transition-all sm:px-7 ${
                        isOpen
                          ? "border-saffron-400/50 bg-gradient-to-br from-saffron-50 to-cream-50 shadow-md"
                          : "border-gold-500/15 bg-cream-50/60 hover:border-saffron-300/50"
                      }`}
                    >
                      <span className="font-display text-2xl text-saffron-600">{l.no}</span>
                      <span className="flex-1">
                        <span className="block font-deva text-xl font-semibold text-maroon-700 sm:text-2xl">
                          {t(l.hi, l.en)}
                        </span>
                        <span className="mt-1 block text-sm text-maroon-700/60">
                          {l.placeHi ? `${t(l.placeHi, l.placeEn!)} — ` : ""}
                          {t(l.roleHi, l.roleEn)}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-6 w-6 shrink-0 text-saffron-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <FadeIn>
                        <div className="border-t border-gold-500/15 px-5 pb-6 pt-4 sm:px-7">
                          <p className="leading-8 text-maroon-700/85">{t(l.bodyHi, l.bodyEn)}</p>
                          {l.cta && (
                            <Link
                              href={l.cta}
                              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-saffron-700 hover:text-saffron-600"
                            >
                              {t(l.ctaHi!, l.ctaEn!)} <ArrowRight className="h-4 w-4" />
                            </Link>
                          )}
                        </div>
                      </FadeIn>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING QUOTE */}
      <section className="bg-gradient-to-b from-maroon-700 to-maroon-800 py-20 text-cream-100 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <Quote className="mx-auto mb-6 h-10 w-10 text-gold-300/60" />
            <p className="font-deva text-3xl leading-14 text-cream-100 sm:text-4xl sm:leading-16">
              "{t("हिर अंत, हिर कथा अंतसा", "Hir ant, hir katha antasa")}"
            </p>
            <p className="mt-4 font-deva text-xl text-gold-300">
              {t("शांति, शांति, शांति", "Shanti, shanti, shanti")}
            </p>
            <p className="mt-4 text-sm text-cream-100/60">{t("— पुस्तक का समापन", "— Closing words of the booklet")}</p>
            <button
              onClick={shareClosing}
              className="mt-8 rounded-full border border-gold-400/40 px-6 py-3 text-sm font-medium text-gold-300 transition-colors hover:bg-gold-400/10"
            >
              {t("WhatsApp पर साझा करें", "Share on WhatsApp")}
            </button>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-24">
        <Reveal>
          <Lotus className="mx-auto mb-6 h-14 w-14 text-saffron-500" />
          <h2 className="font-deva text-2xl font-semibold text-maroon-700 sm:text-3xl">
            {t("परम्परा का अगला अध्याय", "The next chapter of the lineage")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-maroon-700/70">
            {t(
              "परम्परा के मध्यबिंदु पर कौन बैठे — गुरु जी की कथा और उपदेश पढ़ें।",
              "Who sits at the heart of the lineage — read Guruji's katha and teachings."
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/guruji/katha"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron-500 to-maroon-600 px-7 py-3.5 font-semibold text-cream-50 shadow-lg shadow-saffron-500/25 transition-all hover:shadow-xl hover:shadow-saffron-500/40"
            >
              {t("जीवन कथा देखें", "Read the Katha")}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/upadesh"
              className="inline-flex items-center gap-2 rounded-full border-2 border-maroon-600/30 px-7 py-3.5 font-medium text-maroon-700 transition-colors hover:border-saffron-500 hover:text-saffron-700"
            >
              {t("उपदेश पढ़ें", "Read Teachings")}
            </Link>
          </div>
          <OmDivider className="mt-14" />
        </Reveal>
      </section>
    </>
  );
}
