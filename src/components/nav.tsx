"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Languages } from "lucide-react";
import { useLang } from "@/lib/lang";

const links = [
  { href: "/guruji", hi: "गुरु जी", en: "Guruji" },
  { href: "/guruji/katha", hi: "कथा", en: "Katha" },
  { href: "/parampara", hi: "परम्परा", en: "Lineage" },
  { href: "/ashram", hi: "आश्रम", en: "Ashram" },
  { href: "/trustees", hi: "नियामक सभा", en: "Trustees" },
  { href: "/vrindavan", hi: "वरिणдаवन", en: "Vrindavan" },
  { href: "/rooms", hi: "कमरा", en: "Rooms" },
  { href: "/donate", hi: "दान", en: "Donate" },
  { href: "/contact", hi: "संपर्क", en: "Contact" },
];

export function Nav() {
  const { lang, t, toggle } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-cream-50/95 backdrop-blur-md shadow-[0_1px_0_rgba(201,162,39,0.35)]"
          : "bg-gradient-to-b from-cream-100/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-maroon-600 font-deva text-lg text-cream-50 shadow-md">
            हरि
          </span>
          <span className="font-deva text-xl font-semibold tracking-wide text-maroon-700">
            {t("हरि बोल मंदिर", "Hari Bol Mandir")}
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-[15px] transition-colors hover:text-saffron-600 ${
                pathname.startsWith(l.href) ? "font-semibold text-saffron-600" : "text-maroon-700/80"
              }`}
            >
              {t(l.hi, l.en)}
            </Link>
          ))}
          <button
            onClick={toggle}
            className="flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-cream-50 px-3 py-1.5 text-sm text-maroon-700 shadow-sm transition-colors hover:border-saffron-500 hover:text-saffron-600"
            aria-label={lang === "hi" ? "Switch to English" : "हिन्दी में पढ़ें"}
          >
            <Languages className="h-4 w-4" />
            {lang === "hi" ? "EN" : "हिं"}
          </button>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggle}
            className="rounded-full border border-gold-500/40 bg-cream-50 px-3 py-1.5 text-sm text-maroon-700"
            aria-label={lang === "hi" ? "Switch to English" : "हिन्दी में पढ़ें"}
          >
            {lang === "hi" ? "EN" : "हिं"}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg p-2 text-maroon-700 hover:bg-cream-200"
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-gold-500/20 bg-cream-50 px-4 pb-6 pt-2 lg:hidden" aria-label="Mobile">
          <ul className="grid gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-lg ${
                    pathname.startsWith(l.href)
                      ? "bg-saffron-100 font-semibold text-maroon-700"
                      : "text-maroon-700/80 hover:bg-cream-200"
                  }`}
                >
                  {t(l.hi, l.en)}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/rooms"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-gradient-to-r from-saffron-500 to-maroon-600 px-6 py-3 text-center text-lg font-semibold text-cream-50 shadow-lg"
          >
            {t("कमरा बुक करें", "Book a Room")}
          </Link>
        </nav>
      )}
    </header>
  );
}
