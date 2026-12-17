"use client";

import { MapPin, Phone, Mail, Map } from "lucide-react";
import { useLang } from "@/lib/lang";
import { Reveal } from "@/components/motion";
import { PageHeader, PlaceholderNote } from "@/components/primitives";
import { Lotus, OmDivider } from "@/components/decor";

const phone = "+91-XXXXX-XXXXX";
const email = "office@haribolmandir.org";
const addressHi = "हरि बोल मंदिर\nबांके बिहारी मंदिर के पास\nवृंदावन, उत्तर प्रदेश 281121";
const addressEn = "Hari Bol Mandir\nNear Bank Bihari Temple\nVrindavan, Uttar Pradesh 281121";

export default function Contact() {
  const { t, lang } = useLang();

  return (
    <>
      <PageHeader
        eyebrow={["संपर्क", "Contact"]}
        hi="हमसे मिलें"
        en="Visit Us"
        leadHi="आश्रम आने का मन हो तो — द्वार सदा खुले हैं।"
        leadEn="Should you wish to visit — the doors are always open."
      />

      <section className="mx-auto max-w-5xl px-4 py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal className="space-y-6">
            <div className="rounded-3xl border border-gold-500/15 bg-cream-50 p-8 shadow-sm">
              <h2 className="font-deva text-2xl font-semibold text-maroon-700">
                {t("पता", "Address")}
              </h2>
              <div className="mt-4 flex gap-3 text-maroon-700/75">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-saffron-500" />
                <pre className="font-body text-[17px] leading-8 whitespace-pre-wrap">
                  {lang === "hi" ? addressHi : addressEn}
                </pre>
              </div>

              <PlaceholderNote
                className="mt-6"
                hi="सटीक स्थान के लिए मानचित्र देखें।"
                en="See map for exact location."
              />
            </div>

            <div className="rounded-3xl border border-gold-500/15 bg-cream-50 p-8 shadow-sm">
              <h2 className="font-deva text-2xl font-semibold text-maroon-700">
                {t("कॉल / व्हाट्सएप", "Call / WhatsApp")}
              </h2>
              <div className="mt-4 space-y-4 text-maroon-700/75">
                <a
                  href={`tel:${phone}`}
                  className="flex gap-3 rounded-xl border border-gold-400/30 bg-cream-100 p-4 transition hover:border-saffron-400"
                >
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-saffron-500" />
                  <div>
                    <p className="font-medium">{t("फोन", "Phone")}</p>
                    <p className="font-mono text-sm">{phone}</p>
                  </div>
                </a>
                <a
                  href={`https://wa.me/91${phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 rounded-xl border border-gold-400/30 bg-cream-100 p-4 transition hover:border-saffron-400"
                >
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-saffron-500" />
                  <div>
                    <p className="font-medium">{t("व्हाट्सएप", "WhatsApp")}</p>
                    <p className="font-mono text-sm">{phone}</p>
                  </div>
                </a>
                <a
                  href={`mailto:${email}`}
                  className="flex gap-3 rounded-xl border border-gold-400/30 bg-cream-100 p-4 transition hover:border-saffron-400"
                >
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-saffron-500" />
                  <div>
                    <p className="font-medium">{t("ईमेल", "Email")}</p>
                    <p className="font-mono text-sm">{email}</p>
                  </div>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="space-y-6">
            <div className="rounded-3xl border border-gold-500/15 bg-cream-50 p-8 shadow-sm">
              <h2 className="font-deva text-2xl font-semibold text-maroon-700">
                {t("मानचित्र", "Map")}
              </h2>
              <div className="mt-4 aspect-[4/3] rounded-2xl overflow-hidden border border-gold-400/30 bg-cream-100">
                <iframe
                  title={t("आश्रम स्थान", "Ashram location")}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=77.690%2C27.580%2C77.700%2C27.590&amp;layer=mapnik&amp;marker=27.585%2C77.695"
                  className="h-full w-full border-0"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="mt-4 text-center">
                <a
                  href="https://www.openstreetmap.org/search?query=Hari%20Bol%20Mandir%20Vrindavan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-saffron-600 hover:underline"
                >
                  <Map className="h-4 w-4" />
                  {t("OpenStreetMap पर बड़ा मानचित्र देखें", "View larger map on OpenStreetMap")}
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-gold-500/15 bg-cream-50 p-8 shadow-sm text-center">
              <Lotus className="mx-auto mb-4 h-12 w-12 text-saffron-500" />
              <h2 className="font-deva text-xl font-semibold text-maroon-700">
                {t("आने का समय", "Visiting Hours")}
              </h2>
              <p className="mt-2 text-maroon-700/75">
                {t("सुबह 6:00 – शाम 8:00 (दैनिक)", "6:00 AM – 8:00 PM (Daily)")}
              </p>
              <PlaceholderNote
                className="mt-4"
                hi="विशेष उत्सवों पर समय बदल सकते हैं।"
                en="Timings may vary on special festivals."
              />
            </div>
          </Reveal>
        </div>

        <OmDivider className="my-12 [&>span]:from-transparent [&>span]:to-gold-400/30" />

        <Reveal>
          <div className="rounded-3xl border border-gold-500/15 bg-gradient-to-br from-maroon-600/5 to-maroon-700/5 p-8 shadow-sm text-center">
            <Lotus className="mx-auto mb-4 h-12 w-12 text-saffron-500" />
            <h2 className="font-deva text-2xl font-semibold text-maroon-700 sm:text-3xl">
              {t("कुछ पूछना चाहते हैं?", "Have a question?")}
            </h2>
            <p className="mt-3 max-w-xl mx-auto text-[17px] leading-8 text-maroon-700/75">
              {t(
                "कमरे, दान, या आश्रम के बारे में कोई भी सवाल — हमें लिखें या कॉल करें।",
                "Any question about rooms, donations, or the ashram — write or call us."
              )}
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 rounded-xl bg-saffron-500 px-6 py-3 text-base font-medium text-cream-50 transition hover:bg-saffron-600"
              >
                <Phone className="h-5 w-5" />
                {t("कॉल करें", "Call Now")}
              </a>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-gold-400/50 bg-transparent px-6 py-3 text-base font-medium text-maroon-700 transition hover:bg-gold-400/10"
              >
                <Mail className="h-5 w-5" />
                {t("ईमेल लिखें", "Write Email")}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
