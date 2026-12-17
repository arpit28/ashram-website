"use client";

import { Copy, Check, HeartHandshake } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/lib/lang";
import { Reveal } from "@/components/motion";
import { PageHeader, PlaceholderNote, QuoteCard } from "@/components/primitives";
import { Lotus, OmDivider } from "@/components/decor";

export default function Donate() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const upiId = "haribolmandir@upi";
  const upiName = "Hari Bol Mandir";

  const copyUpi = async () => {
    await navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <PageHeader
        eyebrow={["सेवा", "Service"]}
        hi="दान"
        en="Donate"
        leadHi="आपका दान आश्रम के भजन, भोग और भंडारे की सेवा में लगता है।"
        leadEn="Your donation supports the ashram's kirtan, bhog and bhandara services."
      />

      <section className="mx-auto max-w-3xl px-4 py-16">
        <Reveal>
          <div className="rounded-3xl border border-gold-500/15 bg-cream-50 p-8 shadow-sm text-center">
            <Lotus className="mx-auto mb-6 h-14 w-14 text-saffron-500" />
            <h2 className="font-deva text-2xl font-semibold text-maroon-700 sm:text-3xl">
              {t("UPI दान", "UPI Donation")}
            </h2>
            <p className="mt-4 text-[17px] leading-8 text-maroon-700/75">
              {t("कृपया नीचे दी गई UPI ID पर दान करें — आपका नाम और राशि स्वतः जुड़ जाएगी।",
                "Please donate via the UPI ID below — your name and amount will be linked automatically.")}
            </p>

            <div className="mt-8 flex flex-col items-center gap-4">
              <div className="flex w-full max-w-xs items-center gap-3 rounded-xl border-2 border-gold-400/40 bg-cream-100 px-4 py-3">
                <span className="font-mono text-maroon-700 text-base">{upiId}</span>
                <button
                  onClick={copyUpi}
                  className="ml-auto flex items-center gap-1.5 rounded-lg bg-saffron-500 px-3 py-1.5 text-sm font-medium text-cream-50 transition hover:bg-saffron-600"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {t(copied ? "नकल हुई" : "नकल करें", copied ? "Copied" : "Copy")}
                </button>
              </div>
              <p className="text-sm text-maroon-700/60">{t("नाम: ", "Name: ")}{upiName}</p>
            </div>

            <PlaceholderNote
              className="mt-6"
              hi="UPI QR कोड बाद में जोड़ा जाएगा — अभी ID कॉपी करें।"
              en="UPI QR code will be added later — copy the ID for now."
            />
            <Reveal>
              <div className="flex justify-center mt-8">
                <img src="/images/upi-qr.jpg" alt="UPI QR Code" className="h-24 w-24 rounded-lg border-2 border-gold-400/40" />
              </div>
            </Reveal>
          </div>
        </Reveal>
      </section>

      <section className="bg-gradient-to-b from-maroon-700 to-maroon-800 py-16 text-cream-100">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <OmDivider className="mb-6" />
          <QuoteCard
            text={t(
              "सेवा का फल शांति है — जब तक दान न दीजिए, तब तक मन में शांति नहीं।",
              "The fruit of service is peace — until you give, the mind does not find peace.",
            )}
            source={t("— परम्परा की वाणी", "— A saying of the tradition")}
            link="https://haribolmandir.org/donate"
          />
        </div>
      </section>
    </>
  );
}
