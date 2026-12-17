"use client";

import { useState } from "react";
import Link from "next/link";

export default function AdminLogin() {
  const [isHindi, setIsHindi] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const t = (hi: string, en: string) => (isHindi ? hi : en);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("admin_auth", JSON.stringify({ token: data.token, admin: data.admin }));
        window.location.href = "/admin";
      } else {
        const data = await response.json();
        setError(t("गलत ईमेल या पासवर्ड", "Invalid credentials"));
      }
    } catch {
      setError(t("नेटवर्क त्रुटि", "Network error"));
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
      <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-2">{t("एडमिन लॉगिन", "Admin Login")}</h1>
        <p className="text-gray-600 text-center mb-6">{t("हरि बोल मंदिर एडमिन पैनल", "Hari Bol Mandir Admin Panel")}</p>
        <button
          onClick={() => setIsHindi(!isHindi)}
          className="block mx-auto mb-4 text-sm px-3 py-1.5 border border-gray-300 rounded-full hover:bg-gray-100"
        >
          {isHindi ? "English" : "हिंदी"}
        </button>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button type="submit" className="w-full bg-orange-600 text-white py-3 rounded-md font-medium hover:bg-orange-700 transition-colors">
            Login
          </button>
        </form>
        <Link href="/" className="block text-center mt-4 text-orange-600 hover:underline">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
