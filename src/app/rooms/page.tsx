"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Bed, Clock, MapPin, Users } from "lucide-react";
import { useLang } from "@/lib/lang";
import { PageHeader, PlaceholderNote, SectionHeading } from "@/components/primitives";
import { Lotus, OmDivider } from "@/components/decor";
import { Reveal } from "@/components/motion";

const roomTypes = [
  {
    id: "simple",
    hi: "सरल कमरा",
    en: "Simple Room",
    hiBody: "एकल भक्तों के लिए शांत, बुनियादी कमरा।",
    enBody: "Quiet, basic room for a single devotee.",
    capacity: 1,
    price: "₹300/रात",
    priceEn: "₹300/night",
  },
  {
    id: "standard",
    hi: "मानक कमरा",
    en: "Standard Room",
    hiBody: "दो अतिथियों के लिए आरामदायक कमरा।",
    enBody: "Comfortable room for two guests.",
    capacity: 2,
    price: "₹500/रात",
    priceEn: "₹500/night",
  },
  {
    id: "family",
    hi: "परिवार कमरा",
    en: "Family Room",
    hiBody: "छोटे परिवारों के लिए विस्तृत कमरा।",
    enBody: "Spacious room for small families.",
    capacity: 4,
    price: "₹800/रात",
    priceEn: "₹800/night",
  },
  {
    id: "deluxe",
    hi: "डीलक्स कमरा",
    en: "Deluxe Room",
    hiBody: "विशेष अतिथियों के लिए सुसज्जित कमरा।",
    enBody: "Well-appointed room for special guests.",
    capacity: 2,
    price: "₹1,200/रात",
    priceEn: "₹1,200/night",
  },
  {
    id: "suite",
    hi: "सुइट",
    en: "Suite",
    hiBody: "दीर्घ प्रवास के लिए सबसे आरामदायक स्थान।",
    enBody: "Most comfortable space for extended stays.",
    capacity: 4,
    price: "₹1,800/रात",
    priceEn: "₹1,800/night",
  },
];

export default function Rooms() {
  const { t } = useLang();
  const router = useRouter();
  const [selectedDates, setSelectedDates] = useState<{ checkIn?: string; checkOut?: string }>({});
  const [selectedRoomType, setSelectedRoomType] = useState<string>("");
  const [captcha, setCaptcha] = useState({ a: 1, b: 1 });

  const newCaptcha = () => {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    setCaptcha({ a, b });
  };

  // Set default dates and generate initial CAPTCHA
  useEffect(() => {
    if (!selectedDates.checkIn) {
      const today = new Date();
      const nextDay = new Date(today);
      nextDay.setDate(today.getDate() + 1);
      const checkOut = new Date(today);
      checkOut.setDate(today.getDate() + 2);
      setSelectedDates({
        checkIn: nextDay.toISOString().split("T")[0],
        checkOut: checkOut.toISOString().split("T")[0],
      });
    }
    newCaptcha();
  }, []);

  const bookRoom = (roomId: string) => {
    setSelectedRoomType(roomId);
    const params = new URLSearchParams({ room: roomId });
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <>
      <PageHeader
        eyebrow={["कमरे", "Rooms"]}
        hi="आश्रम में ठहरना"
        en="Stay at the Ashram"
        leadHi="वृन्दावन के निकट शांत आश्रम में ठहरने के लिए पाँच प्रकार के कमरे। कमरों की तस्वीरें जल्द जुड़ेंगी।"
        leadEn="Five room types for a quiet stay near Vrindavan. Room photos will be added soon."
      />

      <SectionHeading
        hi="कमरे के प्रकार"
        en="Room Types"
        sub={["अपनी जरूरत के अनुसार कमरा चुनें", "Choose a room that fits your stay"]}
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {roomTypes.map((room, i) => (
            <Reveal key={room.id} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-gold-500/15 bg-cream-50 p-6 sm:p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden mb-5 border border-gold-500/20 bg-gradient-to-br from-saffron-200/60 via-cream-200 to-maroon-200/40">
                  <Lotus className="absolute right-4 top-4 h-8 w-8 text-saffron-500/40" />
                  <div className="absolute inset-0 flex items-end p-4">
                    <span className="text-[11px] md:text-sm font-semibold text-maroon-800 bg-cream-50/80 px-2 py-0.5 rounded">
                      {room.price}
                    </span>
                  </div>
                </div>
                <div className="mb-3 flex items-center gap-2 text-saffron-600 text-xs uppercase tracking-[0.2em]">
                  <Users className="h-4 w-4" />
                  <span>{t("क्षमता", "Capacity")}: {room.capacity}</span>
                </div>
                <h3 className="font-deva text-xl font-semibold text-maroon-700 mb-1">{t(room.hi, room.en)}</h3>
                <p className="mt-1 text-[15px] leading-7 text-maroon-700/70">{t(room.hiBody, room.enBody)}</p>
                <div className="mt-5 pt-4 border-t border-maroon-100/50 flex items-center justify-between">
                  <span className="text-xs text-maroon-700/50 uppercase tracking-[0.15em]">
                    {t("तस्वीर जोड़ी जाएगी", "Photo coming soon")}
                  </span>
                  <button
                    onClick={() => bookRoom(room.id)}
                    className="inline-flex items-center gap-2 rounded-full bg-maroon-700 px-4 py-2 text-[12px] font-semibold text-cream-50 transition-colors hover:bg-maroon-800 hover:shadow-lg hover:shadow-saffron-500/25"
                  >
                    {t("बुक करें", "Book")}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Booking notice */}
      <section className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <PlaceholderNote
          className="mx-auto max-w-lg"
          hi="ऑनलाइन भुगतान लिंक अभी नहीं है — बुकिंग अनुरोध प्राप्त करने के बाद भुगतान लिंक भेजा जाएगा।"
          en="Online payment link is not available yet — a payment link will be sent after your booking request is received."
        />
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <Reveal>
          <Lotus className="mx-auto mb-6 h-12 w-12 text-saffron-500" />
          <h2 className="font-deva text-2xl font-semibold text-maroon-700 sm:text-3xl">
            {t("तारीख चुनें और बुक करें", "Pick Your Dates and Book")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-maroon-700/70">
            {t(
              "आश्रम के निकट शांत ठहरने के लिए कमरा बुक करें। बुकिंग अनुरोध पेंडिंग रहेगा जब तक भुगतान की पुष्टि नहीं हो जाती।",
              "Book a quiet stay near the ashram. Your booking stays pending until payment is confirmed."
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron-500 to-maroon-600 px-7 py-3.5 font-semibold text-cream-50 shadow-lg shadow-saffron-500/25 transition-all hover:shadow-xl hover:shadow-saffron-500/40"
            >
              {t("बुकिंग शुरू करें", "Start Booking")}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/vrindavan"
              className="inline-flex items-center gap-2 rounded-full border-2 border-maroon-600/30 px-7 py-3.5 font-medium text-maroon-700 transition-colors hover:border-saffron-500 hover:text-saffron-700"
            >
              {t("वृन्दावन का इतिहास", "Vrindavan's History")}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
