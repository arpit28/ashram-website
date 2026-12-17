"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useLang } from "@/lib/lang";
import { Reveal } from "@/components/motion";
import { PageHeader, PlaceholderNote } from "@/components/primitives";
import { Lotus, OmDivider } from "@/components/decor";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    n: "01",
    hi: "जन्म",
    en: "The Birth",
    hiBody:
      "प्रभु गुंजामली जी की जन्म-भूमि छिंदवाड़ा का इलाका है। जन्म पर दिया गया नाम ‘श्री कृष्ण दास’ था। [जन्म सदी — पुस्तक के संबंधित पन्ने अस्पष्ट हैं, पुष्टि की प्रतीक्षा में; साइट पर अभी कोई सदी नहीं लिखी]",
    enBody:
      "Prabhu Gunjamali ji were born in the Chhindwada region, and were named ‘Shri Krishna Das’ at birth. [Century of birth — the booklet pages are faded, pending confirmation; no century is printed on the site for now]",
  },
  {
    n: "02",
    hi: "बचपन",
    en: "Childhood",
    hiBody:
      "बचपन से ही प्रभु-भक्ति का झुकाव [बचपन के घटना-क्रम वाले पन्ने पुस्तक की स्कैन में अस्पष्ट हैं — मूल से मिलान कर यहाँ सही विवरण आएँगे]",
    enBody:
      "The bent towards devotion to the Lord began in childhood [the pages on childhood events are faded in the scans — the verified details will be placed here after checking the original]",
  },
  {
    n: "03",
    hi: "दृष्टि में नाम",
    en: "The Name in a Vision",
    hiBody:
      "नाम ‘गुंजामली’ एक दिव्य दृष्टि में दिया गया [दृष्टि का विवरण पुस्तक के पेज 9 पर अस्पष्ट है — पुष्टि की प्रतीक्षा में]",
    enBody:
      "The name ‘Gunjamali’ was given in a divine vision [the vision’s details are faded on booklet page 9 — pending confirmation]",
  },
  {
    n: "04",
    hi: "तप और भक्ति",
    en: "Tap and Bhakti",
    hiBody:
      "साधना की गहराई का उल्लेख — वजय दास का ८० दिन का तप [घटना का विवरण पुस्तक में अपूर्ण है — पुष्टि की प्रतीक्षा में]",
    enBody:
      "A reference to the depth of the sadhana — the 80-day tap of Vjay Das [the account is incomplete in the booklet — pending confirmation]",
  },
  {
    n: "05",
    hi: "वृन्दावन आगमन",
    en: "Coming to Vrindavan",
    hiBody:
      "इसी के बाद प्रभु गुंजामली जी वृन्दावन में निवास करने लगे, जहाँ प्रभु-सेवा और भक्ति का जीवन बनी। [निवास और सेवा के विवरण पुष्टि की प्रतीक्षा में]",
    enBody:
      "After this, Prabhu Gunjamali ji settled in Vrindavan, where a life of service and devotion took root. [Details of the stay and service are pending confirmation]",
  },
  {
    n: "06",
    hi: "गद्दी और परम्परा",
    en: "The Gaddi and the Lineage",
    hiBody:
      "गद्दी की परम्परा में दौलत रम जी उत्तराधिकारी बने; आश्रम का आधार बँधा और परम्परा फैली। [विस्तार पुष्टि की प्रतीक्षा में]",
    enBody:
      "In the gaddi lineage, Daulat Ram ji became the successor; the ashram took root and the lineage spread. [Further details pending confirmation]",
  },
  {
    n: "07",
    hi: "विरासत",
    en: "The Legacy",
    hiBody:
      "लगभग २०० वर्षों की गोदवामी परम्परा आज भी जीवित है — दिल्ली के परमानन्द, मलताण के तुलसीदास, कमरिलिया के जयदेव (‘आरती’ के रचयिता), रघुनाथ लाल और बहादुर गोदवामी। पुस्तक का समापन: ‘हिर अंत, हिर कथा अंतसा’ — और अंतिम पंक्ति ‘शांति, शांति, शांति’।",
    enBody:
      "The Godavari lineage of some 200 years lives on today — Paramanand of Delhi, Tulsidas of Multan, Jayadev of Kamriya (composer of the ‘Aarti’), Raghunath Lal and Bahadur Goswami. The booklet closes with: ‘Hir ant, hir katha antasa’ — and its final line, ‘Shanti, shanti, shanti’.",
  },
];

const moments = [
  {
    hi: "८० दिन का तप",
    en: "The 80-day tap",
    hiBody: "वजय दास का तप — साधना की गहराई [विवरण पुष्टि की प्रतीक्षा में]",
    enBody: "The tap of Vjay Das — the depth of sadhana [details pending confirmation]",
  },
  {
    hi: "दृष्टि में नाम ‘गुंजामली’",
    en: "‘Gunjamali’ in a vision",
    hiBody: "एक दिव्य दृष्टि में नाम का दान [विवरण अस्पष्ट — पुष्टि की प्रतीक्षा में]",
    enBody: "The name given in a divine vision [details faded — pending confirmation]",
  },
  {
    hi: "१२ फरवरी — मद् भागवत का पाठ",
    en: "12 February — Madhava Bhagavata recital",
    hiBody: "भगवत-पाठ की रस्म, जैसे पुस्तक (१९७८) में वर्णित है",
    enBody: "The recital of the Bhagavata, as recorded in the booklet (1978)",
  },
  {
    hi: "१६ फरवरी — भोग",
    en: "16 February — the Bhog",
    hiBody: "भोग की रस्म और गोस्वामी वासुदेव जी की याद में",
    enBody: "The bhog offering, in the remembrance of Goswami Vasudev ji",
  },
  {
    hi: "१९७८ — पहला भंडारा",
    en: "1978 — the first bhandara",
    hiBody: "पहला भंडारा [पुस्तक की रिकॉर्डिंग; विस्तार पुष्टि की प्रतीक्षा में]",
    enBody: "The first bhandara [as recorded in the booklet; details pending confirmation]",
  },
  {
    hi: "गीता का वचन",
    en: "The Gita verse",
    hiBody: "‘…मेरी शरण आ, मैं तेरा सब पापी से मुक्त कर दूँगा’ — पुस्तक में उद्धृत",
    enBody: "‘…Come to My shelter; I shall free you of all your sins’ — quoted in the booklet",
  },
];

export default function Katha() {
  const { t } = useLang();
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
      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((el) => {
        gsap.from(
          el,
          {
            opacity: 0,
            y: 48,
            scrollTrigger: { trigger: el, start: "top 78%", once: true },
            duration: 0.9,
            ease: "power2.out",
          }
        );
      });
    });
    return () => ctx.revert();
  }, [reduce]);

  return (
    <>
      <PageHeader
        eyebrow={["गुरु जी", "Guruji"]}
        hi="जीवन कथा"
        en="The Life Story"
        leadHi="प्रभु गुंजामली जी की जीवन-कथा — अध्याय-दर-अध्याय, समय के साथ खोलती हुई।"
        leadEn="The life story of Prabhu Gunjamali ji, chapter by chapter, unfolding in time."
        image="/guruji.webp"
      />

      <PlaceholderNote
        className="mx-auto mt-10 max-w-3xl px-4"
        hi="ध्यान दें: अध्यायों का पाठ पुस्तक ‘प्रभु गुंजामली का जीवन परिचय’ (गोस्वामी कृष्णानन्द) पर आधारित है। पुस्तक के कुछ पन्ने स्कैन में अस्पष्ट हैं — ऐसे विवरण को [पुष्टि की प्रतीक्षा में] के रूप में दर्शाया गया है; मूल पुस्तक से मिलान के बाद उसे बदला जाएगा। जन्म सदी की पुष्टि होने तक साइट पर कोई सदी नहीं लिखी गई है।"
        en="Note: the chapter text is based on the booklet ‘Prabhu Gunjamali ka Jeevan Parichay’ (Goswami Krishnanand). Some pages are faded in the scans — such details are shown as [pending confirmation] and will be replaced after checking the original. Until the century of birth is confirmed, no century is printed on the site."
      />

      {/* TIMELINE */}
      <section className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="relative flex gap-6 sm:gap-10">
          <div className="relative w-1 flex-none rounded-full bg-gold-500/20" aria-hidden="true">
            <div
              ref={railRef}
              className="absolute inset-0 origin-top scale-y-0 rounded-full bg-gradient-to-b from-saffron-500 to-gold-500"
            />
          </div>

          <div className="flex-1 space-y-14 sm:space-y-20">
            {chapters.map((c) => (
              <article key={c.n} data-chapter className="relative pl-8 sm:pl-10">
                <span className="absolute -left-[5.5rem] top-0 hidden h-10 w-10 items-center justify-center rounded-full border-2 border-saffron-500 bg-cream-50 font-display text-sm font-bold text-saffron-700 sm:flex">
                  {c.n}
                </span>
                <h2 className="font-deva text-2xl font-semibold text-maroon-700 sm:text-3xl">
                  <span className="mr-3 font-display text-lg text-gold-600">{c.n}</span>
                  {t(c.hi, c.en)}
                </h2>
                <p className="mt-3 max-w-2xl text-[17px] leading-8 text-maroon-700/80 sm:text-lg sm:leading-9">
                  {t(c.hiBody, c.enBody)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MOMENTS */}
      <section className="bg-gradient-to-b from-maroon-700 to-maroon-800 py-20 text-cream-100 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <OmDivider className="mb-6" />
            <h2 className="font-deva text-3xl font-semibold text-gold-300 sm:text-4xl">
              {t("कथा के क्षण", "Moments from the Katha")}
            </h2>
            <p className="mt-3 text-cream-100/70">
              {t("पुस्तक में वर्णित प्रमुख घटनाएँ — १९७८ की रिकॉर्डिंग और तप-कथाएँ", "Key events recorded in the booklet — the 1978 entries and the tapas")}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {moments.map((m, i) => (
              <Reveal key={i} delay={(i % 3) * 0.1}>
                <div className="h-full rounded-2xl border border-gold-400/25 bg-maroon-600/40 p-6 backdrop-blur-sm transition-colors hover:border-gold-400/50">
                  <div className="mb-3 flex items-center gap-2 text-gold-300">
                    <Sparkles className="h-5 w-5" />
                    <span className="text-xs uppercase tracking-[0.25em]">{t("क्षण", "Moment")}</span>
                  </div>
                  <h3 className="font-deva text-lg font-semibold text-gold-300">{t(m.hi, m.en)}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-cream-100/75">{t(m.hiBody, m.enBody)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-24">
        <Reveal>
          <Lotus className="mx-auto mb-6 h-14 w-14 text-saffron-500" />
          <h2 className="font-deva text-2xl font-semibold text-maroon-700 sm:text-3xl">
            {t("‘हिर अंत, हिर कथा अंतसा’", "‘Hir ant, hir katha antasa’")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-maroon-700/70">
            {t(
              "पुस्तक यहीं समाप्त होती है — ‘शांति, शांति, शांति’ के साथ। परम्परा आज भी जीवित है: जानिए कड़ियाँ और उपदेश।",
              "The booklet ends here — with ‘Shanti, shanti, shanti’. The lineage lives on today: meet its links and its teachings."
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/parampara"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron-500 to-maroon-600 px-7 py-3.5 font-semibold text-cream-50 shadow-lg shadow-saffron-500/25 transition-all hover:shadow-xl hover:shadow-saffron-500/40"
            >
              {t("परम्परा देखें", "See the Lineage")}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/upadesh"
              className="inline-flex items-center gap-2 rounded-full border-2 border-maroon-600/30 px-7 py-3.5 font-medium text-maroon-700 transition-colors hover:border-saffron-500 hover:text-saffron-700"
            >
              {t("उपदेश पढ़ें", "Read Teachings")}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
