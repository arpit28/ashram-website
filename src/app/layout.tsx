import type { Metadata } from "next";
import { Cormorant_Garamond, Poppins, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/lang";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const tiro = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  variable: "--font-tiro",
  display: "swap",
  weight: "400",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Hari Bol Mandir, Vrindavan — Ashram, Rooms & Guruji's Lineage",
    template: "%s — Hari Bol Mandir, Vrindavan",
  },
  description:
    "Hari Bol Mandir is a non-profit ashram in Vrindavan continuing the lineage of Shri Krishna Das Gunjamali ji. Read the katha, explore the parampara, and book a room to stay.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="hi"
      className={`${cormorant.variable} ${tiro.variable} ${poppins.variable}`}
      style={{ scrollbarGutter: "stable" }}
    >
      <body>
        <LanguageProvider>
          <SmoothScroll>
            <Nav />
            <main id="main" className="pt-[68px]">
              {children}
            </main>
            <Footer />
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
