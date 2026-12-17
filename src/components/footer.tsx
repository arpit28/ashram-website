import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { OmDivider, Lotus } from "@/components/decor";

const phone = "+91-XXXXX-XXXXX";
const email = "office@haribolmandir.org";

export function Footer() {
  return (
    <footer className="mt-24 bg-maroon-700 text-cream-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-saffron-700 font-deva text-lg text-cream-50">
                हरि
              </span>
              <div>
                <p className="font-deva text-xl font-semibold">हरि बोल मंदिर</p>
                <p className="text-sm text-cream-100/70">Hari Bol Mandir, Vrindavan</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-cream-100/80">
              A quiet ashram in Vrindavan continuing the lineage of Shri Krishna Das Gunjamali ji.
              All work here is by contribution, without expectation of return.
            </p>
            <Lotus className="mt-6 h-10 w-10 text-gold-400/60" />
          </div>

          <div>
            <h3 className="font-deva text-lg font-semibold text-gold-300">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/guruji", hi: "गुरु जी", en: "Guruji" },
                { href: "/parampara", hi: "परम्परा", en: "Lineage" },
                { href: "/ashram", hi: "आश्रम", en: "Ashram" },
                { href: "/rooms", hi: "कमरा", en: "Rooms" },
                { href: "/donate", hi: "दान", en: "Donate" },
                { href: "/contact", hi: "संपर्क", en: "Contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-cream-100/80 transition-colors hover:text-saffron-300">
                    {l.hi}{" "}
                    <span className="text-cream-100/50">/ {l.en}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-deva text-lg font-semibold text-gold-300">Reach Us</h3>
            <ul className="mt-4 space-y-3 text-sm text-cream-100/80">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-300" />
                <span>
                  Hari Bol Mandir,
                  <br />
                  near Bank Bihari temple,
                  <br />
                  Vrindavan, Uttar Pradesh
                </span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron-300" />
                <a href={`tel:${phone}`} className="transition-colors hover:text-saffron-300">
                  {phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-saffron-300" />
                <a href={`mailto:${email}`} className="transition-colors hover:text-saffron-300">
                  {email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <OmDivider className="mt-12 opacity-60 [&>span]:from-transparent [&>span]:to-gold-400/30" />

        <p className="mt-6 text-center text-xs leading-6 text-cream-100/50">
          <span className="font-deva">हरि हरि</span> — Hari Bol Mandir is a non-profit ashram.
          All content, images and translations are for devotional use.
        </p>
      </div>
    </footer>
  );
}
