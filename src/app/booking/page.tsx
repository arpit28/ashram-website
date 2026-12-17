"use client";

import { useState } from "react";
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

export default function Booking() {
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

  const onSubmit = async (data: any) => {
    // In next phase, add UPI payment placeholder step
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
        alert(t("बुकिंग अनुरोध प्राप्त हुआ!","Booking request received!"));
        router.push("/");
      } else {
        alert(t("त्रुटि हुई।","An error occurred."));
      }
    } catch (e) {
      alert(t("त्रुटि हुई।","An error occurred."));
    }
  };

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
