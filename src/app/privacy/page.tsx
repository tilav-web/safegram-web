import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Maxfiylik Siyosati (Privacy Policy)",
  description: "Safegram ilovasining maxfiylik siyosati va foydalanuvchi ma'lumotlarini himoya qilish tamoyillari.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#080c14] text-gray-300 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Bosh sahifaga qaytish</span>
        </Link>

        {/* Title */}
        <div className="border-b border-white/10 pb-6">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Safegram Security Policy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Maxfiylik Siyosati (Privacy Policy)
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Oxirgi yangilanish: 2026-yil 9-dekabr • {SITE_CONFIG.company.legalName}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-gray-300">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">1. Kirish va Umumiy Qoidalar</h2>
            <p>
              Safegram (<strong>{SITE_CONFIG.company.legalName}</strong> tomonidan ishlab chiqilgan ilova, &quot;biz&quot;, &quot;bizning ilova&quot;) foydalanuvchilarning shaxsiy ma&apos;lumotlari daxlsizligi va xavfsizligini birlamchi qadriyat deb biladi. Ushbu Maxfiylik Siyosati Safegram (Android va iOS) ilovalaridan foydalanish jarayonida ma&apos;lumotlar qay tartibda himoyalanishini belgilaydi.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">2. Xabarlar Shifrlanishi va Daxlsizlik</h2>
            <p>
              Sizning barcha shaxsiy xabarlaringiz, media fayllaringiz va kontaktlaringiz ilg'or shifrlash protokollari orqali himoyalanadi. Safegram jamoasi yoki uchinchi shaxslar sizning yozishmalaringizni o'qish, nusxalash yoki o'zgartirish imkoniyatiga ega emas.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">3. Kiberxavfsizlik va Kiruvchi Fayllar Skriningi</h2>
            <p>
              Chatlarda yuborilgan fayllar smartfonga zarar yetkazmasligi uchun xavfsizlik tekshiruvidan o'tkaziladi. Bu jarayonda shaxsiy fayllar mazmuni ochilmaydi, faqat ularning xavfsizlik belgilari va ruxsatnomalari tahlil qilinadi.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">4. Uchinchi Tomonlar va Reklama</h2>
            <p>
              Safegram foydalanuvchilarning ma'lumotlarini hech qanday uchinchi tomonlarga yoki reklama agentliklariga sotmaydi va taqdim etmaydi. Ilovada foydalanuvchini kuzatuvchi tijoriy reklama trekerlari mavjud emas.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-white">5. Bog&apos;lanish (Contact Information)</h2>
            <p>
              Maxfiylik siyosatiga oid savollar va takliflar bo&apos;lsa, quyidagi rasmiy aloqa kanallari orqali bog&apos;lanishingiz mumkin:
            </p>
            <div className="font-mono text-sm space-y-1">
              <p className="text-white">
                Company: {SITE_CONFIG.company.legalName} ({SITE_CONFIG.company.city}, {SITE_CONFIG.company.country})
              </p>
              <p className="text-emerald-400">
                Email:{" "}
                <a href={`mailto:${SITE_CONFIG.company.email}`} className="underline underline-offset-2">
                  {SITE_CONFIG.company.email}
                </a>
              </p>
              <p className="text-emerald-400">Portal: {SITE_CONFIG.url}</p>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}
