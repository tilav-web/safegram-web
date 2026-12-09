import Link from "next/link";
import { ArrowLeft, LifeBuoy, Mail, Building2, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Qo'llab-quvvatlash (Support)",
  description:
    "Safegram ilovasi foydalanuvchilari uchun rasmiy yordam va texnik qo'llab-quvvatlash sahifasi — TILAV LLC.",
};

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[#080c14] text-gray-300 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Bosh sahifaga qaytish</span>
        </Link>

        <div className="border-b border-white/10 pb-6">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <LifeBuoy className="w-4 h-4" />
            <span>Safegram Official Support</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Qo&apos;llab-quvvatlash (Support)
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Safegram (Android &amp; iOS) — Developed and operated by {SITE_CONFIG.company.legalName}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-gray-300">
          <section className="rounded-xl border border-white/10 bg-white/[0.02] p-6 space-y-4">
            <h2 className="text-xl font-bold text-white">
              Aloqa ma&apos;lumotlari / Contact Details
            </h2>
            <p>
              Ilova ishlashi, xavfsizlik, maxfiylik yoki akkaunt bo&apos;yicha savollaringiz bo&apos;lsa, rasmiy qo&apos;llab-quvvatlash pochtamizga murojaat qiling.{" "}
              <span className="text-gray-400">
                (For technical assistance, account inquiries, or feedback regarding Safegram, please reach out via email.)
              </span>
            </p>
            <div className="space-y-3 pt-2 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Email:{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.company.email}`}
                    className="font-mono text-emerald-400 hover:text-emerald-300 underline underline-offset-2"
                  >
                    {SITE_CONFIG.company.email}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Developer / Legal Entity:{" "}
                  <strong className="text-white">{SITE_CONFIG.company.legalName}</strong>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Location:{" "}
                  <span className="text-white">
                    {SITE_CONFIG.company.city}, {SITE_CONFIG.company.country}
                  </span>
                </span>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              Tez-tez so&apos;raladigan savollar (FAQ)
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-white">
                  1. Ilovaga kirish kodi kelmasa nima qilish kerak?
                </h3>
                <p className="text-gray-400 mt-1">
                  Telefon raqamingizni xalqaro formatda (+998...) to&apos;g&apos;ri kiritganingizni tekshiring. Agar avval boshqa qurilmada Telegram sessiyangiz faol bo&apos;lsa, tasdiqlash kodi o&apos;sha sessiyaga yuboriladi.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-white">
                  2. Zararli fayllar qanday tekshiriladi?
                </h3>
                <p className="text-gray-400 mt-1">
                  Safegram chatlarda keladigan shubhali o&apos;rnatish fayllari va xavfli ruxsatnomalarni yuklashdan oldin tekshiradi. Shaxsiy yozishmalar mazmuni ochilmaydi.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-white">
                  3. Ma&apos;lumotlarni o&apos;chirish yoki maxfiylik so&apos;rovi
                </h3>
                <p className="text-gray-400 mt-1">
                  Akkaunt yoki ma&apos;lumotlarga oid so&apos;rovlar uchun{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.company.email}`}
                    className="text-emerald-400 underline underline-offset-2"
                  >
                    {SITE_CONFIG.company.email}
                  </a>{" "}
                  manziliga yozing — murojaatlar 24–48 soat ichida ko&apos;rib chiqiladi.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
