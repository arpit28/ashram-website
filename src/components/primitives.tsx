"use client";

import { useLang } from "@/lib/lang";
import { Reveal } from "@/components/motion";
import { OmDivider, Lotus } from "@/components/decor";

export function SectionHeading({ hi, en, sub }: { hi: string; en: string; sub?: [string, string] }) {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-2xl text-center">
      <OmDivider className="mb-6" />
      <h2 className="font-deva text-3xl font-semibold text-maroon-700 sm:text-4xl md:text-[2.75rem]">
        {t(hi, en)}
      </h2>
      {sub && <p className="mt-4 text-lg leading-8 text-maroon-700/70">{t(sub[0], sub[1])}</p>}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  hi,
  en,
  leadHi,
  leadEn,
  image,
}: {
  eyebrow?: [string, string];
  hi: string;
  en: string;
  leadHi?: string;
  leadEn?: string;
  image?: string;
}) {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden">
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover opacity-25"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cream-100/60 via-maroon-700/70 to-maroon-700" />
        </div>
      )}
      <div className={`relative mx-auto max-w-4xl px-4 text-center ${image ? "py-24 sm:py-32 text-cream-50" : "pb-4 pt-14 sm:pt-20"}`}>
        {eyebrow && (
          <p className={`mb-4 text-sm uppercase tracking-[0.35em] ${image ? "text-gold-300" : "text-saffron-600"}`}>
            {t(eyebrow[0], eyebrow[1])}
          </p>
        )}
        <h1 className={`font-deva text-4xl font-semibold sm:text-5xl md:text-6xl ${image ? "text-cream-50" : "text-maroon-700"}`}>
          {t(hi, en)}
        </h1>
        {(leadHi || leadEn) && (
          <p className={`mx-auto mt-5 max-w-2xl text-lg leading-8 ${image ? "text-cream-100/85" : "text-maroon-700/75"}`}>
            {t(leadHi ?? "", leadEn ?? "")}
          </p>
        )}
      </div>
    </section>
  );
}

export function PlaceholderNote({ hi, en, items, className = "" }: { hi: string; en: string; items?: string[]; className?: string }) {
  const { t } = useLang();
  return (
    <Reveal className={className}>
      <aside className="rounded-2xl border border-dashed border-saffron-300 bg-saffron-50 p-5 text-[15px] leading-7 text-maroon-700/80">
        <p className="font-deva font-semibold text-saffron-700">{t(hi, en)}</p>
        {items && (
          <ul className="mt-2 list-inside list-disc space-y-1 text-maroon-700/70">
            {items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        )}
      </aside>
    </Reveal>
  );
}

export function QuoteCard({ text, source, link }: { text: string; source?: string; link?: string }) {
  const { t } = useLang();
  const share = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(`${text}${source ? "\n" + source : ""}\n${link}`);
      alert(t("कोट कॉपी हो गया — WhatsApp में भेजें", "Quote copied — paste into WhatsApp"));
    } catch {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  };
  return (
    <Reveal>
      <figure className="group relative overflow-hidden rounded-3xl border border-gold-500/20 bg-gradient-to-br from-cream-50 to-saffron-50 p-7 shadow-sm transition-shadow hover:shadow-lg">
        <Lotus className="absolute -right-5 -top-5 h-28 w-28 text-saffron-200/50 transition-transform duration-500 group-hover:scale-110" />
        <blockquote className="relative font-deva text-xl leading-9 text-maroon-700">{text}</blockquote>
        {source && <figcaption className="relative mt-4 text-sm text-maroon-700/60">{source}</figcaption>}
        <button
          onClick={share}
          className="relative mt-5 rounded-full border border-saffron-500/40 bg-cream-50 px-4 py-2 text-sm font-medium text-saffron-700 transition-colors hover:bg-saffron-100"
        >
          {t("WhatsApp पर साझा करें", "Share on WhatsApp")}
        </button>
      </figure>
    </Reveal>
  );
}
