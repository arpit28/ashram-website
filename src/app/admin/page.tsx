"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { pb } from "@/lib/pocketbase";

// Force dynamic rendering for admin page (requires auth/backend)
export const dynamic = "force-dynamic";

type Tab = "rooms" | "bookings" | "settings" | "content";

function loadAuth(): { token: string; admin: any } | null {
  try {
    const raw = localStorage.getItem("admin_auth");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function Admin() {
  const [isHindi, setIsHindi] = useState(true);
  const [adminLoading, setAdminLoading] = useState(true);
  const [adminUser, setAdminUser] = useState<any>(null);
  const [tab, setTab] = useState<Tab>("bookings");
  const [rooms, setRooms] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [settings, setSettings] = useState<any[]>([]);
  const [content, setContent] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("pending");
  const [utrInputs, setUtrInputs] = useState<Record<string, string>>({});
  const [editingContent, setEditingContent] = useState<string | null>(null);
  const [calOffset, setCalOffset] = useState(0);
  const router = useRouter();

  const t = (hi: string, en: string) => (isHindi ? hi : en);

  const fetchData = useCallback(async () => {
    try {
      const [roomsData, bookingsData, settingsData, contentData] = await Promise.all([
        pb.collection("rooms").getFullList(),
        pb.collection("bookings").getFullList({ sort: "created:desc" }),
        pb.collection("settings").getFullList(),
        pb.collection("content").getFullList(),
      ]);
      setRooms(roomsData);
      setBookings(bookingsData);
      setSettings(settingsData);
      setContent(contentData);
    } catch (err) {
      setError(t("डेटा लोड नहीं हो सका", "Failed to load data"));
      console.error(err);
    }
  }, [isHindi]);

  // Verify saved admin session on mount
  useEffect(() => {
    const checkAuth = async () => {
      const auth = loadAuth();
      if (auth) {
        pb.authStore.importFromJSON({ token: auth.token });
        setAdminUser(auth.admin);
      }
      setAdminLoading(false);
    };
    checkAuth();
  }, []);

  useEffect(() => {
    if (adminUser) fetchData();
  }, [adminUser, fetchData]);

  const login = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const email = (form.email as HTMLInputElement).value;
    const password = (form.password as HTMLInputElement).value;
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("admin_auth", JSON.stringify({ token: data.token, admin: data.admin }));
        pb.authStore.importFromJSON({ token: data.token });
        setAdminUser(data.admin);
        fetchData();
      } else {
        setError(t("गलत ईमेल या पासवर्ड", "Invalid credentials"));
      }
    } catch {
      setError(t("लॉगिन विफल", "Login failed"));
    }
  };

  const logout = () => {
    localStorage.removeItem("admin_auth");
    pb.authStore.clear();
    setAdminUser(null);
    router.push("/admin/login");
  };

  const confirmBooking = async (id: string, utr: string, file: File | null) => {
    setError("");
    try {
      if (file) {
        await pb.collection("bookings").upload(id, "payment_screenshot", file, true);
      }
      await pb.collection("bookings").update(id, { status: "confirmed", utr_id: utr });
      setUtrInputs((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      fetchData();
    } catch (err: any) {
      setError(err.message || t("बुकिंग कन्फर्म नहीं हो सकी", "Failed to confirm booking"));
    }
  };

  const rejectBooking = async (id: string) => {
    const reason = window.prompt(
      t("अस्वीकृत करने का कारण (आंतरिक नोट):", "Reason for rejection (internal note):") || ""
    );
    try {
      await pb.collection("bookings").update(id, {
        status: "rejected",
        internal_note: reason || "",
      });
      fetchData();
    } catch (err: any) {
      setError(err.message || t("बुकिंग अस्वीकृत नहीं हो सकी", "Failed to reject booking"));
    }
  };

  const deleteRoom = async (id: string) => {
    if (!window.confirm(t("क्या आप सच में यह कमरा हटाना चाहते हैं?", "Delete this room type?"))) return;
    try {
      await pb.collection("rooms").delete(id);
      fetchData();
    } catch (err: any) {
      setError(err.message || t("कमरा हटाया नहीं जा सका", "Failed to delete room"));
    }
  };

  const siteRow = settings.find((s: any) => s.key === "site");
  const siteValue = siteRow?.value || {};

  const saveSettings = async (upiId: string, trustName: string, qrFile: File | null) => {
    try {
      if (qrFile && siteRow) {
        await pb.collection("settings").upload(siteRow.id, "qr_image", qrFile, true);
      }
      const value = { ...siteValue, upi_id: upiId, trust_name: trustName };
      if (siteRow) {
        await pb.collection("settings").update(siteRow.id, { value });
      } else {
        await pb.collection("settings").create({ key: "site", value });
      }
      fetchData();
      alert(t("सेटिंग्स सहेजीं", "Settings saved"));
    } catch (err: any) {
      setError(err.message || t("सेटिंग्स नहीं सहेज सकीं", "Failed to save settings"));
    }
  };

  const saveContent = async (id: string, fields: Record<string, string>) => {
    try {
      await pb.collection("content").update(id, fields);
      setEditingContent(null);
      fetchData();
    } catch (err: any) {
      setError(err.message || t("सामग्री नहीं सहेज सकी", "Failed to save content"));
    }
  };

  // Simple month calendar of bookings
  const monthBase = new Date();
  monthBase.setMonth(monthBase.getMonth() + calOffset, 1);
  const year = monthBase.getFullYear();
  const month = monthBase.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = monthBase.toLocaleDateString(isHindi ? "hi-IN" : "en-US", {
    month: "long",
    year: "numeric",
  });
  const activeBookings = bookings.filter(
    (b) => b.status === "confirmed" || b.status === "pending"
  );
  const bookingsByDay = (day: number) =>
    activeBookings.filter(
      (b) =>
        b.check_in &&
        new Date(b.check_in).getMonth() === month &&
        new Date(b.check_in).getFullYear() === year &&
        new Date(b.check_in).getDate() === day
    );

  if (adminLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-orange-600 mx-auto"></div>
          <p className="text-lg text-gray-600 mt-4">{t("एडमिन पैनल लोड हो रहा है...", "Loading admin panel...")}</p>
        </div>
      </div>
    );
  }

  if (!adminUser) {
    return (
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-8">
            <h1 className="text-2xl font-bold text-gray-800 text-center mb-2">{t("एडमिन लॉगिन", "Admin Login")}</h1>
            <form onSubmit={login} className="space-y-4 mt-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" name="email" required className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input type="password" name="password" required className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <button type="submit" className="w-full bg-orange-600 text-white py-3 rounded-md font-medium hover:bg-orange-700 transition-colors">
                {t("लॉग इन करें", "Login")}
              </button>
            </form>
          </div>
        </div>
      </main>
    );
  }

  const statusColor: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-700",
    cancelled: "bg-gray-200 text-gray-700",
    expired: "bg-gray-100 text-gray-500",
  };

  const filteredBookings =
    statusFilter === "all" ? bookings : bookings.filter((b) => b.status === statusFilter);

  const exportCsv = () => {
    const rows = filteredBookings.map((b) => [
      b.reference_id || b.id,
      b.guest_name,
      b.guest_phone,
      b.email,
      b.room_type_name || b.room_type,
      b.check_in,
      b.check_out,
      b.num_guests,
      b.status,
      b.utr_id || "",
      b.internal_note || "",
      b.created,
    ]);
    const header = [
      "reference", "guest_name", "guest_phone", "email", "room",
      "check_in", "check_out", "guests", "status", "utr_id", "note", "created",
    ];
    const esc = (v: any) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [header, ...rows].map((r) => r.map(esc).join(",")).join("\n");
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bookings-${statusFilter}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{t("एडमिन पैनल", "Admin Panel")}</h1>
            <p className="text-sm text-gray-500">{adminUser?.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsHindi(!isHindi)}
              className="text-sm px-3 py-1.5 border border-gray-300 rounded-full hover:bg-gray-100"
            >
              {isHindi ? "EN" : "हिंदी"}
            </button>
            <button onClick={logout} className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700">
              {t("लॉग आउट", "Logout")}
            </button>
          </div>
        </div>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <div className="flex flex-wrap gap-2 mb-6">
          {(["bookings", "rooms", "settings", "content"] as Tab[]).map((x) => (
            <button
              key={x}
              onClick={() => setTab(x)}
              className={`px-4 py-2 rounded-full font-medium ${
                tab === x ? "bg-orange-600 text-white" : "bg-white text-gray-800 border border-gray-300"
              }`}
            >
              {x === "bookings" ? t("बुकिंग", "Bookings") :
               x === "rooms" ? t("कमरे", "Rooms") :
               x === "settings" ? t("सेटिंग्स", "Settings") :
               t("सामग्री", "Content")}
            </button>
          ))}
        </div>

        {tab === "bookings" && (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">{t("बुकिंग प्रबंधन", "Bookings")}</h2>

            {/* Month calendar */}
            <div className="bg-white rounded-xl shadow-md p-4 mb-6">
              <div className="flex justify-between items-center mb-3">
                <button onClick={() => setCalOffset(calOffset - 1)} className="text-gray-600 px-2">←</button>
                <span className="font-medium text-gray-800">{monthLabel}</span>
                <button onClick={() => setCalOffset(calOffset + 1)} className="text-gray-600 px-2">→</button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {["सो", "मंगल", "बुध", "गुरु", "शुक्र", "शनि", "रवि"].map((d) => (
                  <div key={d} className="font-medium text-gray-500 py-1">{d}</div>
                ))}
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const items = bookingsByDay(day);
                  return (
                    <div
                      key={day}
                      className={`py-2 rounded border text-sm ${
                        items.length ? "bg-orange-50 border-orange-200" : "border-transparent"
                      }`}
                      title={items.map((b) => b.guest_name).join(", ")}
                    >
                      {day}
                      {items.length > 0 && (
                        <div className="text-[10px] text-orange-700 font-medium">{items.length}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["pending", "confirmed", "rejected", "cancelled", "expired", "all"].map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1 rounded-full text-sm ${
                    statusFilter === s ? "bg-orange-600 text-white" : "bg-white border border-gray-300 text-gray-700"
                  }`}
                >
                  {s}
                </button>
              ))}
              <button
                onClick={exportCsv}
                className="ml-auto px-3 py-1 rounded-full text-sm bg-gray-800 text-white hover:bg-gray-700"
              >
                ⬇ {t("CSV निर्यात करें", "Export CSV")}
              </button>
            </div>

            {filteredBookings.length === 0 ? (
              <p className="text-gray-500">{t("कोई बुकिंग नहीं।", "No bookings.")}</p>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map((b) => (
                  <div key={b.id} className="bg-white rounded-xl shadow-md p-5">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-800">{b.guest_name}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor[b.status] || ""}`}>
                            {b.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          {b.room_type_name || b.room_type} • {b.check_in} → {b.check_out} • {b.num_guests}{" "}
                          {t("अतिथि", "guests")} • 📞 {b.guest_phone} • {b.guest_city}
                        </div>
                        {b.utr_id && <div className="text-xs text-gray-500 mt-1">UTR: {b.utr_id}</div>}
                        {b.internal_note && <div className="text-xs text-gray-400 mt-1">Note: {b.internal_note}</div>}
                        {b.payment_screenshot && (
                          <a
                            href={typeof b.payment_screenshot === "string" ? b.payment_screenshot : undefined}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-orange-600 hover:underline"
                          >
                            {t("पेमेंट स्क्रीनशॉट देखें", "View payment screenshot")}
                          </a>
                        )}
                      </div>
                      <div className="text-xs text-gray-400">ref: {b.reference_id}</div>
                    </div>

                    {b.status === "pending" && (
                      <div className="mt-4 border-t pt-3 flex flex-wrap items-center gap-2">
                        <input
                          value={utrInputs[b.id] || ""}
                          onChange={(e) => setUtrInputs({ ...utrInputs, [b.id]: e.target.value })}
                          placeholder={t("UTR ID (यूपीआई लेन-देन संख्या)", "UTR ID (UPI transaction number)")}
                          className="flex-1 min-w-[200px] px-3 py-2 border border-gray-300 rounded-md text-sm"
                        />
                        <label className="text-sm px-3 py-2 border border-dashed border-gray-300 rounded-md cursor-pointer hover:bg-gray-50">
                          {t("स्क्रीनशॉट अपलोड करें (वैकल्पिक)", "Upload screenshot (optional)")}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                try {
                                  await pb.collection("bookings").upload(b.id, "payment_screenshot", file, true);
                                  fetchData();
                                } catch (err: any) {
                                  setError(err.message || "Upload failed");
                                }
                              }
                            }}
                          />
                        </label>
                        <button
                          onClick={() => confirmBooking(b.id, utrInputs[b.id] || "", null)}
                          className="bg-green-600 text-white px-4 py-2 rounded-md text-sm hover:bg-green-700"
                        >
                          {t("पुष्टि करें", "Confirm")}
                        </button>
                        <button
                          onClick={() => rejectBooking(b.id)}
                          className="bg-red-500 text-white px-4 py-2 rounded-md text-sm hover:bg-red-600"
                        >
                          {t("अस्वीकृत", "Reject")}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "rooms" && (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">{t("कमरे", "Rooms")}</h2>
            <button
              onClick={() => router.push("/admin/rooms/new")}
              className="mb-4 bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700"
            >
              {t("+ नया कमरा", "+ Add Room")}
            </button>
            {rooms.length === 0 ? (
              <p className="text-gray-500">{t("अभी तक कोई कमरा नहीं।", "No rooms yet.")}</p>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-6">
                {rooms.map((room) => (
                  <div key={room.id} className="flex justify-between items-center border-b pb-4 mb-4 last:border-0">
                    <div>
                      <div className="font-medium text-gray-800">{room.name}</div>
                      <div className="text-sm text-gray-600 mt-1">
                        ₹{room.price_per_night}/{t("रात", "night")} • {t("क्षमता", "Capacity")} {room.capacity} • {room.total_rooms}{" "}
                        {t("कमरे", "rooms")}
                      </div>
                      {room.facilities && <div className="text-xs text-gray-400 mt-1">{room.facilities}</div>}
                    </div>
                    <button
                      onClick={() => deleteRoom(room.id)}
                      className="text-red-500 text-sm px-3 py-1.5 border border-red-200 rounded-md hover:bg-red-50"
                    >
                      {t("हटाएँ", "Delete")}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "settings" && (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">{t("सेटिंग्स", "Settings")}</h2>
            <div className="bg-white rounded-xl shadow-md p-6 max-w-md space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t("यूपीआई आईडी", "UPI ID")}</label>
                <input id="upi_id" defaultValue={siteValue.upi_id || ""} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t("ट्रस्ट का नाम", "Trust Name")}</label>
                <input id="trust_name" defaultValue={siteValue.trust_name || ""} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t("यूपीआई QR कोड", "UPI QR Code")}</label>
                {siteValue.qr_image && (
                  <img src={typeof siteValue.qr_image === "string" ? siteValue.qr_image : siteValue.qr_image.url} alt="UPI QR" className="mb-2 w-32 h-32 object-contain border rounded" />
                )}
                <label className="block text-sm px-3 py-2 border border-dashed border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 w-fit">
                  {t("QR अपलोड करें", "Upload QR")}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file && siteRow) {
                        try {
                          await pb.collection("settings").upload(siteRow.id, "qr_image", file, true);
                          fetchData();
                        } catch (err: any) {
                          setError(err.message || "QR upload failed");
                        }
                      } else if (!siteRow) {
                        alert(t("पहले UPI ID सेव करें, फिर QR अपलोड करें।", "Save UPI ID first, then upload QR."));
                      }
                    }}
                  />
                </label>
              </div>
              <button
                onClick={() =>
                  saveSettings(
                    (document.getElementById("upi_id") as HTMLInputElement).value,
                    (document.getElementById("trust_name") as HTMLInputElement).value,
                    null
                  )
                }
                className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700"
              >
                {t("सेटिंग्स सहेजें", "Save Settings")}
              </button>
            </div>
          </div>
        )}

        {tab === "content" && (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">{t("पेज सामग्री", "Page Content")}</h2>
            {content.length === 0 ? (
              <p className="text-gray-500">{t("सामग्री नहीं मिली।", "No content found.")}</p>
            ) : (
              <div className="space-y-4">
                {content.map((c) => (
                  <div key={c.id} id={`content-card-${c.id}`} className="bg-white rounded-xl shadow-md p-5">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium text-gray-800">
                        [{c.page}] {isHindi ? c.title_hi || c.title_en : c.title_en || c.title_hi}
                      </h3>
                      <button
                        onClick={() => setEditingContent(editingContent === c.id ? null : c.id)}
                        className="text-sm text-orange-600"
                      >
                        {editingContent === c.id ? t("बंद करें", "Close") : t("संपादित करें", "Edit")}
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                      {isHindi ? c.body_hi || c.body_en : c.body_en || c.body_hi}
                    </p>
                    {editingContent === c.id && (
                      <div className="mt-4 space-y-3 border-t pt-4">
                        {(["title_hi", "title_en", "body_hi", "body_en"] as const).map((field) => (
                          <div key={field}>
                            <label className="block text-xs font-medium text-gray-500 mb-1">{field}</label>
                            {field.startsWith("body") ? (
                              <textarea
                                key={c.id + field}
                                defaultValue={c[field] || ""}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                                data-field={field}
                              />
                            ) : (
                              <input
                                key={c.id + field}
                                defaultValue={c[field] || ""}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                                data-field={field}
                              />
                            )}
                          </div>
                        ))}
                        <button
                          onClick={() => {
                            const container = document.getElementById(`content-card-${c.id}`);
                            if (!container) return;
                            const fields: Record<string, string> = {};
                            container.querySelectorAll("[data-field]").forEach((el) => {
                              fields[(el as HTMLElement).dataset.field!] = el.value;
                            });
                            saveContent(c.id, fields);
                          }}
                          className="bg-orange-600 text-white px-4 py-2 rounded-md text-sm hover:bg-orange-700"
                        >
                          {t("सहेजें", "Save")}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
