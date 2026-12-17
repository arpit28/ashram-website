"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useLang } from "@/lib/lang";
import { PageHeader } from "@/components/primitives";
import { Lotus } from "@/components/decor";

const bookingSchema = z.object({
  check_in: z.string().min(1, "Required"),
  check_out: z.string().min(1, "Required"),
  num_guests: z.number().int().min(1, "Required"),
  guest_name: z.string().min(2, "Required"),
  guest_phone: z.string().min(10, "Required"),
  guest_city: z.string().min(2, "Required"),
  captcha_answer: z.number().int(),
});

const UPI_VPA = "goswamidwarkad1@fbl";
const UPI_NAME = "GOSWAMI DWARKADAS GHANSHYAMDAS CHARITABLE TRUST THAKUR GOVERDHAN NATH JI TRUST B";

function BookingFallback() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="rounded-3xl border border-gold-500/15 bg-cream-50 p-8 shadow-sm">
        <p className="text-center text-maroon-700/70">Loading...</p>
      </div>
    </div>
  );
}

function BookingContent() {
  const { t } = useLang();
  const searchParams = useSearchParams();
  const roomId = searchParams.get("room") || "";
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      check_in: new Date().toISOString().split("T")[0],
      check_out: new Date(Date.now() + 86400000).toISOString().split("T")[0],
      num_guests: 1,
      guest_name: "",
      guest_phone: "",
      guest_city: "",
      captcha_answer: 0,
    },
  });

  const [captcha, setCaptcha] = useState({ a: 5, b: 7 });
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data: any) => {
    const bookingData = {
      ...data,
      roomType: roomId,
      status: "pending",
      captcha_question: `${captcha.a} + ${captcha.b} = ?`,
    };

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        alert(t("त्रुटि हुई।", "An error occurred."));
      }
    } catch (e) {
      alert(t("त्रुटि हुई।", "An error occurred."));
    }
  };

  if (submitted) {
    return (
      <>
        <PageHeader
          eyebrow={["बुकिंग", "Booking"]}
          hi="बुकिंग अनुरोध प्राप्त"
          en="Booking Request Received"
          leadHi="आपका अनुरोध प्राप्त हो गया है। भुगतान के लिए नीचे दिए गए QR कोड को स्कैन करें।"
          leadEn="Your request has been received. Scan the QR code below to complete payment."
        />

        <section className="mx-auto max-w-2xl px-4 py-16">
          <div className="rounded-3xl border border-gold-500/15 bg-cream-50 p-8 shadow-sm space-y-6 text-center">
            <Lotus className="mx-auto w-16 h-16 text-gold-500" />
            <h3 className="text-2xl font-serif text-maroon-700">{t("भुगतान करें", "Make Payment")}</h3>
            <p className="text-maroon-700/70">
              {t("कृपया UPI ऐप से स्कैन करें", "Please scan with your UPI app")}
            </p>
            <img
              src="/images/upi-qr.jpg"
              alt="UPI QR Code for payment"
              className="mx-auto max-w-xs rounded-xl border border-gold-300 bg-white p-4 shadow-sm"
            />
            <div className="text-sm text-maroon-700/70 space-y-1">
              <p>
                <strong>{t("UPI ID:", "UPI ID:")}</strong> {UPI_VPA}
              </p>
              <p>
                <strong>{t("नाम:", "Name:")}</strong> {UPI_NAME}
              </p>
            </div>
            <p className="text-xs text-maroon-500">
              {t("भुगतान के बाद स्क्रीनशॉट सुरक्षित रखें।", "Keep a screenshot after payment.")}
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow={["बुकिंग", "Booking"]}
        hi="बुकिंग अनुरोध"
        en="Booking Request"
        leadHi="अपने ठहरने का विवरण साझा करें। भुगतान लिंक बाद में भेजा जाएगा।"
        leadEn="Share your stay details. The payment link will be sent later."
      />

      <section className="mx-auto max-w-2xl px-4 py-16">
        <div className="rounded-3xl border border-gold-500/15 bg-cream-50 p-8 shadow-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-maroon-700">{t("चेक-इन", "Check-in")}</label>
              <input type="date" {...register("check_in")} className="mt-1 w-full rounded-xl border-gold-300 bg-cream-100 p-3" />
            </div>
            <div>
              <label className="block text-sm font-medium text-maroon-700">{t("चेक-आउट", "Check-out")}</label>
              <input type="date" {...register("check_out")} className="mt-1 w-full rounded-xl border-gold-300 bg-cream-100 p-3" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-maroon-700">{t("अतिथि", "Guests")}</label>
                <input type="number" {...register("num_guests", { valueAsNumber: true })} className="mt-1 w-full rounded-xl border-gold-300 bg-cream-100 p-3" />
              </div>
              <div>
                <label className="block text-sm font-medium text-maroon-700">{t("शहर", "City")}</label>
                <input type="text" {...register("guest_city")} className="mt-1 w-full rounded-xl border-gold-300 bg-cream-100 p-3" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-maroon-700">{t("नाम", "Name")}</label>
              <input type="text" {...register("guest_name")} className="mt-1 w-full rounded-xl border-gold-300 bg-cream-100 p-3" />
            </div>
            <div>
              <label className="block text-sm font-medium text-maroon-700">{t("फोन", "Phone")}</label>
              <input type="tel" {...register("guest_phone")} className="mt-1 w-full rounded-xl border-gold-300 bg-cream-100 p-3" />
            </div>

            <div className="mt-6 border-t border-maroon-200 pt-6">
              <p className="mb-3 text-sm text-maroon-700/70">{t("क्या आप मानव हैं? ", "Are you human? ")} {captcha.a} + {captcha.b} = ?</p>
              <input type="number" {...register("captcha_answer", { valueAsNumber: true })} className="w-full rounded-xl border-gold-300 bg-cream-100 p-3" />
            </div>

            <button type="submit" className="mt-4 w-full rounded-xl bg-maroon-700 py-4 font-semibold text-cream-50 transition hover:bg-maroon-800">
              {t("अनुरोध भेजें", "Send Request")}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

export default function Booking() {
  return (
    <Suspense fallback={<BookingFallback />}>
      <BookingContent />
    </Suspense>
  );
}