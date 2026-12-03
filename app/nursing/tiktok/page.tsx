import type { Metadata } from "next";
import Script from "next/script";
import { WatanCareLogo } from "../../WatanCareLogo";
import { ExitPopup } from "../../ExitPopup";
import { TrackVisit, WhatsAppLink, CallLink } from "../../Track";
import { ServiceTabs } from "../ServiceTabs";

const SLUG = "watancare-nursing-tiktok";
const CONVERSION_ID = "AW-16729893640";

// ─── Business details ────────────────────────────────────────────────────────────
const PHONE = "920015981"; // WhatsApp
const WA_TEXT = encodeURIComponent("السلام عليكم، شاهدت إعلانكم على تيك توك وأرغب بالاستفسار عن خدمة التمريض المنزلي 🙏");
const WHATSAPP_URL = `https://wa.me/${PHONE}?text=${WA_TEXT}`;
const WA_TEXT_COMPANION = encodeURIComponent("السلام عليكم، شاهدت إعلانكم على تيك توك وأرغب بالاستفسار عن خدمة المرافقة الصحية المنزلية 🙏");
const WHATSAPP_URL_COMPANION = `https://wa.me/${PHONE}?text=${WA_TEXT_COMPANION}`;
const LICENSE = "1400075347";
const HERO_PHOTO = "/nursing-hero.png";
// ──────────────────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "التمريض المنزلي | وطن كير - مرخّص من وزارة الصحة",
  description:
    "خدمات تمريض منزلية على يد دكتورة وممرضة: علاج الجروح، إعطاء الحقن والأبر، متابعة العلامات الحيوية، والرعاية بعد العمليات — مرخّص من وزارة الصحة.",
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

// ─── Icons (line style) ──────────────────────────────────────────────────────────
const sv = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const Ico = {
  wound:   <svg viewBox="0 0 24 24" {...sv}><path d="M4 12a4 4 0 0 1 4-4h8a4 4 0 0 1 0 8H8a4 4 0 0 1-4-4z"/><path d="M9 8v8M15 8v8"/></svg>,
  syringe: <svg viewBox="0 0 24 24" {...sv}><path d="M4 20l4-4"/><path d="M8 16l8-8"/><path d="M13 8l3-3"/><path d="M15 3l3 3"/><path d="M5.5 14.5l3 3"/></svg>,
  tube:    <svg viewBox="0 0 24 24" {...sv}><path d="M6 4c0 4 3 4 3 8s-3 4-3 8"/><path d="M4 4h4M4 20h4"/><circle cx="17" cy="7" r="3"/><path d="M14.5 8.8L9.5 12"/></svg>,
  gauge:   <svg viewBox="0 0 24 24" {...sv}><path d="M4 15a8 8 0 1 1 16 0"/><path d="M12 15l4-5"/><path d="M4 15h2M18 15h2M12 7v2"/></svg>,
  postop:  <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="12" r="9"/><path d="M12 7.5v9M7.5 12h9"/></svg>,
  catheter:<svg viewBox="0 0 24 24" {...sv}><circle cx="7" cy="7" r="3"/><path d="M9.2 9.2L18 18"/><path d="M18 18v3M18 18h3"/></svg>,
  bedsore: <svg viewBox="0 0 24 24" {...sv}><path d="M3 16h18"/><path d="M5 16v-3a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v3"/><circle cx="17" cy="9" r="2.2"/></svg>,
  elder:   <svg viewBox="0 0 24 24" {...sv}><circle cx="13" cy="4" r="2"/><path d="M13 7v6m0 0l-3 8m3-8l2 5M7 21l2-9 4-1"/><path d="M9 21V11"/></svg>,
  // companion-care tasks
  diaper:  <svg viewBox="0 0 24 24" {...sv}><path d="M4 8h16l-2 9a4 4 0 0 1-4 3h-4a4 4 0 0 1-4-3L4 8z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/></svg>,
  shower:  <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="5" r="1.8"/><path d="M5 9h14"/><path d="M7 9l-1 3M17 9l1 3M9 9.5v4M15 9.5v4M12 9.5v4"/></svg>,
  food:    <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="13" r="6"/><path d="M9 4v3M12 4v3M15 4v3"/></svg>,
  pill:    <svg viewBox="0 0 24 24" {...sv}><rect x="5" y="9" width="14" height="6" rx="3"/><path d="M12 9v6"/></svg>,
  mobility:<svg viewBox="0 0 24 24" {...sv}><circle cx="9" cy="18" r="2.6"/><path d="M9 18V8l6 2 2 6"/><path d="M9 12h4"/></svg>,
  trach:   <svg viewBox="0 0 24 24" {...sv}><path d="M8 10a4 4 0 0 1 8 0"/><circle cx="12" cy="13" r="1.4"/><path d="M9 13H7M17 13h-2"/></svg>,
  stoma:   <svg viewBox="0 0 24 24" {...sv}><rect x="8" y="10" width="8" height="9" rx="3"/><path d="M10 10V8a2 2 0 0 1 4 0v2"/></svg>,
  escort:  <svg viewBox="0 0 24 24" {...sv}><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/><circle cx="12" cy="15" r="1.4"/></svg>,
  vitals:  <svg viewBox="0 0 24 24" {...sv}><path d="M3 12h4l2-6 4 12 2-6h6"/></svg>,
  eatMed:  <svg viewBox="0 0 24 24" {...sv}><path d="M8 3v7a3 3 0 0 0 3 3"/><path d="M8 3a3 3 0 0 0-3 3v3"/><circle cx="17" cy="16" r="3"/><path d="M17 14v1.2l1 .8"/></svg>,
  // shared
  coins:   <svg viewBox="0 0 24 24" {...sv}><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>,
  tools:   <svg viewBox="0 0 24 24" {...sv}><path d="M14.5 5.5a3 3 0 0 0 4 4l-9 9-4 1 1-4 8-10z"/><path d="M13 7l4 4"/></svg>,
  clock:   <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  plan:    <svg viewBox="0 0 24 24" {...sv}><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>,
  expert:  <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="8" r="3.2"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/><path d="M12 4.8v.01M10.6 6.2h2.8"/></svg>,
  steth:   <svg viewBox="0 0 24 24" {...sv}><path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M5 3h2M13 3h2"/><path d="M10 17a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="13" r="2"/></svg>,
  home:    <svg viewBox="0 0 24 24" {...sv}><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>,
  shield:  <svg viewBox="0 0 24 24" {...sv}><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9.5 12l1.8 1.8L15 10"/></svg>,
  people:  <svg viewBox="0 0 24 24" {...sv}><circle cx="9" cy="8" r="2.6"/><circle cx="16.5" cy="9" r="2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M15 19a4.5 4.5 0 0 1 5.5-4.4"/></svg>,
  phone:   <svg viewBox="0 0 24 24" {...sv}><path d="M5 4h3l1.5 4.5L7.5 10a11 11 0 0 0 6 6l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>,
};

const SERVICES: { icon: React.ReactNode; title: string }[] = [
  { icon: Ico.wound,    title: "علاج الجروح وتغيير الضمادات" },
  { icon: Ico.syringe,  title: "إعطاء الحقن والأبر" },
  { icon: Ico.tube,     title: "التغذية الأنبوبية" },
  { icon: Ico.gauge,    title: "متابعة الضغط والسكر" },
  { icon: Ico.postop,   title: "الرعاية بعد العمليات" },
  { icon: Ico.catheter, title: "تغيير القسطرة" },
  { icon: Ico.bedsore,  title: "علاج قرح الفراش" },
  { icon: Ico.elder,    title: "رعاية كبار السن" },
];

const COMPANION_TASKS: { icon: React.ReactNode; title: string }[] = [
  { icon: Ico.diaper,   title: "تغيير حفايض" },
  { icon: Ico.shower,   title: "الاستحمام وتغيير الملابس" },
  { icon: Ico.food,     title: "تحضير الطعام" },
  { icon: Ico.pill,     title: "تذكير بمواعيد الأدوية" },
  { icon: Ico.tube,     title: "التغذية عن طريق الأنبوب" },
  { icon: Ico.mobility, title: "مساعدة المريض بالحركة" },
  { icon: Ico.trach,    title: "العناية بالشق الحنجري" },
  { icon: Ico.stoma,    title: "العناية بكيس الفغر" },
  { icon: Ico.escort,   title: "المرافقة في الزيارات والمواعيد الخارجية" },
  { icon: Ico.vitals,   title: "متابعة العلامات الحيوية" },
  { icon: Ico.eatMed,   title: "الأكل والدواء" },
];

const WHY = [
  { icon: Ico.coins,  label: "أسعار تنافسية وجودة عالية" },
  { icon: Ico.tools,  label: "أجهزة وأدوات طبية حديثة" },
  { icon: Ico.clock,  label: "استجابة سريعة وفريق جاهز" },
  { icon: Ico.plan,   label: "خطة تمريضية مخصصة لكل حالة" },
  { icon: Ico.expert, label: "ممرضات ودكاترة مؤهلون" },
];

function WhatsAppGlyph({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01C17.18 3.04 14.69 2 12.04 2z m0 18.13h-.01c-1.52 0-3-.41-4.3-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.35c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23z"/>
    </svg>
  );
}

export default function NursingLanding() {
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

      <div className="wc-font-ar min-h-screen w-full bg-neutral-100" dir="rtl">
      <style>{CSS}</style>
      <TrackVisit slug={SLUG} />
      <ExitPopup slug={SLUG} whatsappUrl={WHATSAPP_URL} phone={PHONE} service="التمريض المنزلي" />

      <div className="mx-auto max-w-md md:max-w-none bg-[#163f7e] pb-24">

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <div
          className="relative overflow-hidden px-5 pb-8 pt-6"
          style={{ background: "linear-gradient(180deg,#0e7d8f 0%,#13608f 45%,#163f7e 100%)" }}
        >
          {/* Hero photo (left side, fades into gradient). */}
          <div
            className="pointer-events-none absolute left-0 top-0 h-[300px] w-[52%] bg-cover opacity-95"
            style={{
              backgroundImage: `url(${HERO_PHOTO})`,
              backgroundPosition: "30% top",
              WebkitMaskImage: "linear-gradient(to right, #000 45%, transparent), linear-gradient(to bottom, #000 70%, transparent)",
              maskImage: "linear-gradient(to right, #000 45%, transparent), linear-gradient(to bottom, #000 70%, transparent)",
              WebkitMaskComposite: "source-in",
              maskComposite: "intersect",
            }}
          />

          <div className="relative">
            {/* Logo */}
            <div className="wc-float mb-4 flex justify-start">
              <div className="overflow-hidden rounded-xl shadow-lg">
                <WatanCareLogo size="sm" />
              </div>
            </div>

            {/* Upper block — constrained to the right so it clears the left-side photo */}
            <div className="max-w-[64%]" style={{ marginLeft: "auto" }}>
            {/* Headline */}
            <h1 className="wc-fade text-[26px] font-extrabold leading-tight text-white" style={{ animationDelay: "80ms" }}>
              تمريض منزلي متكامل
              <br />
              <span className="text-[#67e3d2]">ممرضة ودكتورة تجيك للبيت</span>
            </h1>

            {/* License pill */}
            <div className="wc-fade mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/15 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm" style={{ animationDelay: "140ms" }}>
              <span className="text-emerald-400">✔</span> مرخّص من وزارة الصحة - ترخيص {LICENSE}
            </div>

            </div>

            {/* Availability box */}
            <div className="wc-fade mt-5 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm" style={{ animationDelay: "220ms" }}>
              <div className="flex items-center gap-2 text-[13px] font-extrabold text-white">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                متاح ممرضات منزلية
              </div>
              <div className="mt-1.5 flex items-center gap-2 text-[13px] font-extrabold text-white">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                متاح مرافقة صحية منزلية
              </div>
            </div>

            {/* CTA */}
            <div className="wc-fade mt-3 flex gap-2" style={{ animationDelay: "260ms" }}>
              <WhatsAppLink
                slug={SLUG}
                href={WHATSAPP_URL}
                conversion
                className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-[#25D366] px-3 py-4 text-[13px] font-extrabold text-white shadow-xl transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <WhatsAppGlyph size={20} /> احجز زيارة تمريضية الآن
              </WhatsAppLink>
              <WhatsAppLink
                slug={SLUG}
                href={WHATSAPP_URL_COMPANION}
                conversion
                className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-[#25D366] px-3 py-4 text-[13px] font-extrabold text-white shadow-xl transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <WhatsAppGlyph size={20} /> احجز مرافقة صحية منزلية
              </WhatsAppLink>
            </div>
            <p className="wc-fade mt-2 flex items-center gap-2 text-[11px] font-semibold text-white/75" style={{ animationDelay: "300ms" }}>
              <span>🔒</span> رد سريع · استشارة مجانية · بدون التزام
            </p>

            {/* Trust mini-cards */}
            <div className="wc-fade mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm" style={{ animationDelay: "360ms" }}>
              {[
                { icon: Ico.steth, t: "ممرضة ودكتورة", s: "في كل زيارة" },
                { icon: Ico.home,  t: "في منزلك", s: "بدون التزام" },
                { icon: Ico.shield, t: "مرخّصة", s: "من وزارة الصحة" },
              ].map((b) => (
                <div key={b.t} className="flex flex-col items-center text-center text-white">
                  <span className="h-7 w-7 text-[#9ff0e3]">{b.icon}</span>
                  <span className="mt-1 text-[11px] font-bold">{b.t}</span>
                  <span className="text-[9px] leading-tight text-white/70">{b.s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── WHITE CONTENT CARD ───────────────────────────────────── */}
        <div className="-mt-4 rounded-t-3xl bg-white px-4 pb-8 pt-6">

          {/* Services / Companion-care tasks (tabbed) */}
          <ServiceTabs nursing={SERVICES} companion={COMPANION_TASKS} />

          {/* Nationalities banner */}
          <img
            src="/nursing-nationalities.png"
            alt="كوادر تمريضية منزلية من مختلف الجنسيات - وطن كير"
            className="mt-6 w-full rounded-2xl shadow-sm"
          />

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

          {/* Dark feature cards */}
          <div className="mt-8 grid grid-cols-3 gap-2.5">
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
            زيارة منزلية في جميع أحياء الرياض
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
