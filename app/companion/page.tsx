import type { Metadata } from "next";
import Script from "next/script";
import { WatanCareLogo } from "../WatanCareLogo";
import { ExitPopup } from "../ExitPopup";
import { TrackVisit, WhatsAppLink, CallLink } from "../Track";

const SLUG = "watancare-companion";
const CONVERSION_ID = "AW-16729893640";

// ─── Business details ────────────────────────────────────────────────────────────
const PHONE = "966539882230"; // رقم المرافقة الصحية (اتصال + واتساب + البوب) = 0539882230 بصيغة E.164
const WA_TEXT = encodeURIComponent("السلام عليكم، شاهدت إعلانكم على قوقل وأرغب بالاستفسار عن خدمة المرافقة الصحية المنزلية 🙏");
const WHATSAPP_URL = `https://wa.me/${PHONE}?text=${WA_TEXT}`;
const LICENSE = "1400075347";
// Drop the hero photo at: public/watancare-hero.jpg  (a nurse caring for an elderly patient)
const HERO_PHOTO = "/watancare-hero.png?v=2";
// ──────────────────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "المرافقة الصحية المنزلية | وطن كير - مرخّص من وزارة الصحة",
  description:
    "خدمة مرافقة صحية منزلية احترافية وموثوقة لكبار السن والمرضى — مرخّصة من وزارة الصحة. تواصل عبر واتساب الآن.",
};

const CSS = `
@keyframes wcFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes wcFloat  { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@keyframes wcRing   { 0% { box-shadow: 0 0 0 0 rgba(37,211,102,.5); } 100% { box-shadow: 0 0 0 14px rgba(37,211,102,0); } }
.wc-fade { opacity: 0; animation: wcFadeUp .7s ease forwards; }
.wc-float { animation: wcFloat 3s ease-in-out infinite; }
.wc-pulse { animation: wcRing 1.8s ease-out infinite; }
@media (prefers-reduced-motion: reduce){ .wc-fade,.wc-float,.wc-pulse{ animation:none; opacity:1; } }
`;

const TEAL = "#0e7d8f";
const PALE = "#eef7f7";

// ─── Icons (line style) ──────────────────────────────────────────────────────────
const sv = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const Ico = {
  elder:   <svg viewBox="0 0 24 24" {...sv}><circle cx="13" cy="4" r="2"/><path d="M13 7v6m0 0l-3 8m3-8l2 5M7 21l2-9 4-1"/><path d="M9 21V11"/></svg>,
  shower:  <svg viewBox="0 0 24 24" {...sv}><path d="M4 14h16M6 14V7a3 3 0 0 1 6 0"/><path d="M12 4h2a3 3 0 0 1 3 3v0"/><path d="M8 18v1M12 18v2M16 18v1"/></svg>,
  pill:    <svg viewBox="0 0 24 24" {...sv}><rect x="5" y="3" width="11" height="6" rx="3"/><path d="M7 9v8a3 3 0 0 0 6 0V9"/><path d="M7 13h6"/></svg>,
  tube:    <svg viewBox="0 0 24 24" {...sv}><rect x="8" y="2" width="8" height="10" rx="2"/><path d="M10 6h4"/><path d="M12 12v4"/><path d="M10 16h4"/><path d="M12 16v4"/><circle cx="12" cy="21.2" r="1"/></svg>,
  calendar:<svg viewBox="0 0 24 24" {...sv}><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/><path d="M8 14l2 2 4-4"/></svg>,
  tube2:   <svg viewBox="0 0 24 24" {...sv}><path d="M9 3v5l-2 2v8a2 2 0 0 0 4 0v-8L9 8"/><path d="M7 14h4"/><path d="M14 6h5M16.5 6v3"/></svg>,
  bandage: <svg viewBox="0 0 24 24" {...sv}><rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="M10 10l4 4M12 8.5v.01M15.5 12v.01M8.5 12v.01M12 15.5v.01"/></svg>,
  catheter:<svg viewBox="0 0 24 24" {...sv}><circle cx="7" cy="5" r="1.6"/><path d="M7 6.6C7 11 17 9 17 14a3 3 0 0 1-6 0"/></svg>,
  heart:   <svg viewBox="0 0 24 24" {...sv}><path d="M3 12h4l2-4 3 8 2-5 2 1h5"/></svg>,
  capsule: <svg viewBox="0 0 24 24" {...sv}><rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-45 12 12)"/><path d="M9 9l6 6"/></svg>,
  coins:   <svg viewBox="0 0 24 24" {...sv}><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>,
  lock:    <svg viewBox="0 0 24 24" {...sv}><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>,
  clock:   <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  medal:   <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/></svg>,
  nurse:   <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="8" r="3.2"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/><path d="M12 4.8v.01M10.6 6.2h2.8"/></svg>,
  shield:  <svg viewBox="0 0 24 24" {...sv}><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9.5 12l1.8 1.8L15 10"/></svg>,
  people:  <svg viewBox="0 0 24 24" {...sv}><circle cx="9" cy="8" r="2.6"/><circle cx="16.5" cy="9" r="2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M15 19a4.5 4.5 0 0 1 5.5-4.4"/></svg>,
  phone:   <svg viewBox="0 0 24 24" {...sv}><path d="M5 4h3l1.5 4.5L7.5 10a11 11 0 0 0 6 6l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>,
  diaper:  <svg viewBox="0 0 24 24" {...sv}><path d="M4 10h16l-2 9H6L4 10z"/><path d="M4 10c1-3 4-4 8-4s7 1 8 4"/><path d="M9 15h6"/></svg>,
  food:    <svg viewBox="0 0 24 24" {...sv}><path d="M3 2v6c0 1.1.9 2 2 2h1v12h2V10h1a2 2 0 0 0 2-2V2"/><path d="M5 2v5M7 2v5"/><path d="M19 2v20M19 2a4 4 0 0 1 0 8"/></svg>,
  walk:    <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="4.5" r="1.8"/><path d="M10 8.5l-2 5 3 1 1 5"/><path d="M10 8.5l3 1 2-2"/><path d="M8 13.5l-2 5"/><path d="M16 8l1 6"/></svg>,
  stoma:   <svg viewBox="0 0 24 24" {...sv}><ellipse cx="12" cy="9" rx="4" ry="3.5"/><path d="M8 11.5C6 13 5 15 5 18h14c0-3-1-5-3-6.5"/><path d="M10 18v3M14 18v3"/></svg>,
  trach:   <svg viewBox="0 0 24 24" {...sv}><rect x="8" y="4" width="8" height="5" rx="1.5"/><path d="M12 9v4"/><path d="M8 13h8"/><path d="M9 13v3a3 3 0 0 0 6 0v-3"/></svg>,
};

const SERVICES: { icon: React.ReactNode; title: string }[] = [
  { icon: Ico.diaper,   title: "تغيير حفايض" },
  { icon: Ico.shower,   title: "الاستحمام وتغيير الملابس" },
  { icon: Ico.food,     title: "تحضير الطعام" },
  { icon: Ico.pill,     title: "تذكير بمواعيد الأدوية" },
  { icon: Ico.tube,     title: "التغذية عن طريق الأنبوب" },
  { icon: Ico.walk,     title: "مساعدة المريض بالحركة" },
  { icon: Ico.trach,    title: "العناية بالشق الحنجري" },
  { icon: Ico.stoma,    title: "العناية بكيس الفغر" },
  { icon: Ico.calendar, title: "المرافقة في الزيارات والمواعيد الخارجية" },
  { icon: Ico.heart,    title: "متابعة العلامات الحيوية" },
  { icon: Ico.capsule,  title: "الأكل والدواء" },
];

const WHY = [
  { icon: Ico.coins, label: "أسعار تنافسية وجودة عالية" },
  { icon: Ico.lock,  label: "خصوصية واحترام تام" },
  { icon: Ico.clock, label: "استجابة سريعة وفريق جاهز" },
  { icon: Ico.medal, label: "جودة عالية ومتابعة دورية" },
  { icon: Ico.nurse, label: "كادر نسائي مدرب ومؤهل" },
];

function WhatsAppGlyph({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01C17.18 3.04 14.69 2 12.04 2z m0 18.13h-.01c-1.52 0-3-.41-4.3-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.35c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23z"/>
    </svg>
  );
}

export default function CompanionLanding() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${CONVERSION_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-config" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${CONVERSION_ID}');
      `}</Script>

      <div className="wc-font-ar min-h-screen w-full bg-white" dir="rtl">
      <style>{CSS}</style>
      <TrackVisit slug={SLUG} />
      <ExitPopup slug={SLUG} whatsappUrl={WHATSAPP_URL} phone={PHONE} service="المرافقة الصحية" />

      <div className="mx-auto max-w-md md:max-w-none bg-[#163f7e] pb-24">

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <div className="px-4 pb-5 pt-3" style={{ background: PALE }}>
          <div className="wc-float mb-3 flex justify-start">
            <div className="overflow-hidden rounded-xl shadow-sm">
              <WatanCareLogo size="sm" />
            </div>
          </div>

          <div className="flex justify-end">
            <div className="wc-fade inline-flex items-center gap-1.5 rounded-full border border-[#0e7d8f]/25 bg-white px-3 py-1.5 text-[11px] font-bold" style={{ color: TEAL }}>
              ✔ سواء كنت في المنزل أو خارجه
            </div>
          </div>

          <div className="mt-3 flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <h1 className="wc-fade text-[19px] font-extrabold leading-tight text-neutral-800" style={{ animationDelay: "100ms" }}>
                أول خدمة <span style={{ color: TEAL }}>مرافقة صحية منزلية</span> تطمئن لها أنت وأحبابك
              </h1>

              <div className="wc-fade mt-3 space-y-1.5" style={{ animationDelay: "180ms" }}>
                {[
                  `مرخّصون من وزارة الصحة — ترخيص ${LICENSE}`,
                  "نصل إليك خلال 45-60 دقيقة",
                  "كادر نسائي مدرب ومؤهل",
                ].map((t) => (
                  <p key={t} className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-600">
                    <span style={{ color: TEAL }}>✔</span> {t}
                  </p>
                ))}
              </div>
            </div>

            <div className="relative w-[40%] shrink-0">
              <div
                className="absolute inset-x-2 bottom-0 h-6 rounded-full opacity-50 blur-lg"
                style={{ background: TEAL }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HERO_PHOTO}
                alt="مرافقة صحية منزلية"
                className="wc-fade relative h-[170px] w-full rounded-2xl object-cover shadow-sm"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <CallLink
              href={`tel:+${PHONE}`}
              conversion
              className="flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-3 text-[12.5px] font-extrabold text-white"
              style={{ background: TEAL }}
            >
              <span className="h-4 w-4 shrink-0">{Ico.phone}</span> اتصل بنا
            </CallLink>
            <WhatsAppLink
              slug={SLUG}
              href={WHATSAPP_URL}
              conversion
              className="flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 px-3 py-3 text-[12.5px] font-extrabold"
              style={{ borderColor: TEAL, color: TEAL }}
            >
              <WhatsAppGlyph size={16} /> تواصل معنا
            </WhatsAppLink>
          </div>
        </div>

        {/* ── WHITE CONTENT CARD ───────────────────────────────────── */}
        <div className="rounded-t-3xl bg-white px-4 pb-8 pt-6">

          {/* Services */}
          <h2 className="text-center text-lg font-extrabold text-[#15599a]">مهام المرافقة الصحية</h2>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                className="wc-fade flex items-center gap-2.5 rounded-2xl bg-[#f1f6f9] px-3 py-3.5"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <span className="h-7 w-7 shrink-0" style={{ color: TEAL }}>{s.icon}</span>
                <p className="min-w-0 text-right text-[13px] font-bold leading-snug text-[#15599a]">{s.title}</p>
              </div>
            ))}
          </div>

          {/* Why choose */}
          <h2 className="mt-8 text-center text-lg font-extrabold text-[#15599a]">لماذا تختار وطن كير؟</h2>
          <div className="mt-4 grid grid-cols-5 gap-1 rounded-2xl bg-[#f1f6f9] px-2 py-4">
            {WHY.map((w) => (
              <div key={w.label} className="flex flex-col items-center px-0.5 text-center">
                <span className="h-7 w-7" style={{ color: TEAL }}>{w.icon}</span>
                <span className="mt-1.5 text-[8.5px] font-semibold leading-tight text-neutral-600">{w.label}</span>
              </div>
            ))}
          </div>

          {/* Nationalities banner */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/watancare-section.png"
            alt="كوادر تمريضية منزلية من مختلف الجنسيات — الفلبينية، الإندونيسية، الباكستانية، الكينية"
            className="mt-8 w-full rounded-2xl shadow-sm"
          />

          {/* Dark feature cards */}
          <div className="mt-6 grid grid-cols-3 gap-2.5">
            {[
              { icon: Ico.people, t: "شركة مرخصة", s: "من وزارة الصحة" },
              { icon: Ico.shield, t: "حماية وخصوصية", s: "تامة" },
              { icon: Ico.phone,  t: "حجز سريع", s: "وسهل" },
            ].map((c) => (
              <div key={c.t} className="flex flex-col items-center rounded-2xl bg-[#1d4f7e] px-2 py-4 text-center text-white">
                <span className="h-7 w-7 text-[#9ff0e3]">{c.icon}</span>
                <p className="mt-2 text-[11px] font-bold leading-tight">{c.t}</p>
                <p className="text-[11px] font-bold leading-tight">{c.s}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-[12px] font-semibold text-[#5b86b3]">
            زيارة منزلية في جميع أنحاء المملكة
          </p>
        </div>
      </div>

      {/* ── Sticky footer bar ────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-md md:max-w-none items-center gap-2.5 px-3 py-2.5">
          <CallLink
            href={`tel:+${PHONE}`}
            conversion
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1565c0] px-4 py-3.5 text-[14px] font-extrabold text-white shadow-lg"
            aria-label="اتصال"
          >
            <span className="h-5 w-5">{Ico.phone}</span> اتصل بنا
          </CallLink>
          <WhatsAppLink
            slug={SLUG}
            href={WHATSAPP_URL}
            conversion
            className="wc-pulse flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 text-[14px] font-extrabold text-white shadow-lg"
          >
            <WhatsAppGlyph size={20} /> واتساب
          </WhatsAppLink>
        </div>
      </div>
      </div>
    </>
  );
}
