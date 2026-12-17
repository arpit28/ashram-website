"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { pb } from "@/lib/pocketbase";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const roomSchema = z.object({
  name: z.string().min(2, "Room name required"),
  capacity: z.number().int().positive("Capacity must be positive"),
  total_rooms: z.number().int().positive("Total rooms must be positive"),
  facilities: z.string().optional(),
  price_per_night: z.number().positive("Price must be positive"),
  description_hi: z.string().optional(),
  description_en: z.string().optional(),
});

export default function AdminRoomNew() {
  const [isHindi, setIsHindi] = useState(true);
  const router = useRouter();

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<zod.infer<typeof roomSchema>>({
    resolver: zodResolver(roomSchema),
  });

  const [submitError, setSubmitError] = useState("");

  const onSubmit = async (data: zod.infer<typeof roomSchema>) => {
    try {
      await pb.collection("rooms").create({
        name: data.name,
        capacity: data.capacity,
        total_rooms: data.total_rooms,
        facilities: data.facilities,
        price_per_night: data.price_per_night,
        description_hi: data.description_hi,
        description_en: data.description_en,
      });
      reset();
      router.push("/admin?tab=rooms");
    } catch (err: any) {
      setSubmitError(err.message || "Failed to create room");
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            {isHindi ? "नया कमरा जोड़ें" : "Add New Room"}
          </h1>
          {submitError && <p className="text-red-500 mb-4">{submitError}</p>}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isHindi ? "कमरा नाम" : "Room Name"}
              </label>
              <input
                {...register("name", { required: true })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isHindi ? "क्षमता" : "Capacity"}
              </label>
              <input
                {...register("capacity", { required: true })}
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isHindi ? "कुल कमरों की संख्या" : "Total Rooms"}
              </label>
              <input
                {...register("total_rooms", { required: true })}
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isHindi ? "सुविधाएं" : "Facilities"}
              </label>
              <input
                {...register("facilities", { required: false })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isHindi ? "रात के लिए कीमत" : "Price per Night"}
              </label>
              <input
                {...register("price_per_night", { required: true })}
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isHindi ? "हिंदी विवरण" : "Hindi Description"}
              </label>
              <textarea
                {...register("description_hi", { required: false })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md h-20"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isHindi ? "English विवरण" : "English Description"}
              </label>
              <textarea
                {...register("description_en", { required: false })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md h-20"
                rows={3}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-orange-600 text-white py-3 rounded-md font-medium hover:bg-orange-700 transition-colors"
                disabled={isSubmitting}
              >
                {isHindi ? "सेव करें" : "Save"}
              </button>
              <button
                type="button"
                onClick={() => {
                  reset();
                  router.push("/admin?tab=rooms");
                }}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-md font-medium hover:bg-gray-300 transition-colors"
              >
                {isHindi ? "रद्द करें" : "Cancel"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}