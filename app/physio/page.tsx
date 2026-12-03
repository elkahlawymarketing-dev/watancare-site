import type { Metadata } from "next";
import Script from "next/script";
import { WatanCareLogo } from "../WatanCareLogo";
import { ExitPopup } from "../ExitPopup";
import { TrackVisit, WhatsAppLink, CallLink } from "../Track";

const SLUG = "watancare-physio";
const CONVERSION_ID = "AW-16729893640";

// ─── Business details ────────────────────────────────────────────────────────────
const CALL_PHONE = "966538252210"; // رقم الفيزيو (اتصال + واتساب) = 0538252210 بصيغة E.164
const CALL_PHONE_DISPLAY = "0" + CALL_PHONE.slice(3); // 0538252210 — يُعرض كنص ليطابق إعلان جوجل
const WA_TEXT = encodeURIComponent("السلام عليكم، شاهدت إعلانكم على قوقل وأرغب بالاستفسار عن خدمة العلاج الطبيعي المنزلية 🙏");
const WHATSAPP_URL = `https://wa.me/${CALL_PHONE}?text=${WA_TEXT}`;
const WEBSITE_URL = "https://watancare.sa/";
const LICENSE = "1400075347";
const HERO_PHOTO = "/physio-hero.png";
// ──────────────────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "العلاج الطبيعي المنزلي | وطن كير - مرخّص من وزارة الصحة",
  description:
    "جلسات علاج طبيعي وتأهيل منزلي للكبار والصغار على يد أخصائيين وأخصائيات مؤهلين — مرخّصة من وزارة الصحة. تواصل عبر واتساب الآن.",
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
  disc:    <svg viewBox="0 0 24 24" {...sv}><path d="M12 3v18"/><path d="M9 6h6M9 18h6"/><ellipse cx="12" cy="12" rx="4.5" ry="2.4"/><path d="M16.5 12H20"/></svg>,
  nerve:   <svg viewBox="0 0 24 24" {...sv}><path d="M10 3c0 4-2 5-2 9 0 3 1.5 4 1.5 7"/><path d="M14 3c0 4 2 5 2 9 0 3-1.5 4-1.5 7"/><path d="M9 11c2-1 4-1 6 0"/></svg>,
  knee:    <svg viewBox="0 0 24 24" {...sv}><path d="M9 3v6a3 3 0 0 0 0 6v6"/><circle cx="9" cy="12" r="2"/><path d="M11 12h6"/></svg>,
  joint:   <svg viewBox="0 0 24 24" {...sv}><circle cx="8.5" cy="8.5" r="3"/><path d="M10.5 10.5l4 4"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>,
  postop:  <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="12" r="9"/><path d="M12 7.5v9M7.5 12h9"/></svg>,
  spine:   <svg viewBox="0 0 24 24" {...sv}><path d="M12 3c-1 2 1 3 0 5s1 3 0 5 1 3 0 5"/><path d="M9 5h6M8.5 9h7M8.5 13h7M9 17h6"/></svg>,
  wheel:   <svg viewBox="0 0 24 24" {...sv}><circle cx="10" cy="18" r="4"/><circle cx="11" cy="4.5" r="1.6"/><path d="M11 6.2V13h5l2.5 5"/><path d="M11 9.5h4"/></svg>,
  brain:   <svg viewBox="0 0 24 24" {...sv}><path d="M12 4a3 3 0 0 0-3 3 3 3 0 0 0-1.2 5.4A3 3 0 0 0 9.5 18a3 3 0 0 0 5 0 3 3 0 0 0 1.7-5.6A3 3 0 0 0 15 7a3 3 0 0 0-3-3z"/><path d="M12 4v14"/></svg>,
  elder:   <svg viewBox="0 0 24 24" {...sv}><circle cx="13" cy="4" r="2"/><path d="M13 7v6m0 0l-3 8m3-8l2 5M7 21l2-9 4-1"/><path d="M9 21V11"/></svg>,
  child:   <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="5" r="2"/><path d="M12 7v6m0 0l-3 7m3-7l3 7M8.5 10h7"/></svg>,
  dumbbell:<svg viewBox="0 0 24 24" {...sv}><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/></svg>,
  // shared
  coins:   <svg viewBox="0 0 24 24" {...sv}><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>,
  tools:   <svg viewBox="0 0 24 24" {...sv}><path d="M14.5 5.5a3 3 0 0 0 4 4l-9 9-4 1 1-4 8-10z"/><path d="M13 7l4 4"/></svg>,
  clock:   <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  plan:    <svg viewBox="0 0 24 24" {...sv}><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>,
  expert:  <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="8" r="3.2"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/><path d="M12 4.8v.01M10.6 6.2h2.8"/></svg>,
  shield:  <svg viewBox="0 0 24 24" {...sv}><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9.5 12l1.8 1.8L15 10"/></svg>,
  people:  <svg viewBox="0 0 24 24" {...sv}><circle cx="9" cy="8" r="2.6"/><circle cx="16.5" cy="9" r="2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M15 19a4.5 4.5 0 0 1 5.5-4.4"/></svg>,
  phone:   <svg viewBox="0 0 24 24" {...sv}><path d="M5 4h3l1.5 4.5L7.5 10a11 11 0 0 0 6 6l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>,
};

const SERVICES: { icon: React.ReactNode; title: string }[] = [
  { icon: Ico.disc,     title: "الانزلاق الغضروفي" },
  { icon: Ico.nerve,    title: "عرق النسا" },
  { icon: Ico.knee,     title: "خشونة الركبة" },
  { icon: Ico.joint,    title: "تغيير المفاصل" },
  { icon: Ico.postop,   title: "تأهيل ما بعد العمليات" },
  { icon: Ico.spine,    title: "إصابة العمود الفقري" },
  { icon: Ico.wheel,    title: "الشلل النصفي والرباعي" },
  { icon: Ico.brain,    title: "الجلطات" },
  { icon: Ico.elder,    title: "تأهيل المسنين" },
  { icon: Ico.child,    title: "أطفال الشلل الدماغي" },
  { icon: Ico.dumbbell, title: "علاج وظيفي" },
];

const WHY = [
  { icon: Ico.coins,  label: "أسعار تنافسية وجودة عالية" },
  { icon: Ico.tools,  label: "أجهزة وأدوات حديثة" },
  { icon: Ico.clock,  label: "استجابة سريعة وفريق جاهز" },
  { icon: Ico.plan,   label: "خطة علاجية مخصصة لكل حالة" },
  { icon: Ico.expert, label: "أخصائيون وأخصائيات مؤهلون" },
];

function WhatsAppGlyph({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01C17.18 3.04 14.69 2 12.04 2z m0 18.13h-.01c-1.52 0-3-.41-4.3-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.35c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23z"/>
    </svg>
  );
}

export default function PhysioLanding() {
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
      <ExitPopup slug={SLUG} whatsappUrl={WHATSAPP_URL} phone={CALL_PHONE} service="العلاج الطبيعي المنزلي" />

      <div className="mx-auto max-w-md md:max-w-none bg-[#163f7e] pb-24">

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <div
          className="relative overflow-hidden px-5 pb-8 pt-6"
          style={{ background: "linear-gradient(180deg,#0e7d8f 0%,#13608f 45%,#163f7e 100%)" }}
        >
          {/* Hero photo (left side, fades into gradient). Falls back to gradient if missing. */}
          <div
            className="pointer-events-none absolute left-0 top-0 h-[300px] w-[52%] bg-cover opacity-95"
            style={{
              backgroundImage: `url(${HERO_PHOTO})`,
              backgroundPosition: "15% top",
              WebkitMaskImage: "linear-gradient(to right, #000 45%, transparent), linear-gradient(to bottom, #000 70%, transparent)",
              maskImage: "linear-gradient(to right, #000 45%, transparent), linear-gradient(to bottom, #000 70%, transparent)",
              WebkitMaskComposite: "source-in",
              maskComposite: "intersect",
            }}
          />

          <div className="relative">
            {/* Logo — top-right (RTL start), always visible, inside hero bounds */}
            <div className="wc-float mb-4 flex justify-start">
              <div className="overflow-hidden rounded-xl shadow-lg">
                <WatanCareLogo size="sm" />
              </div>
            </div>

            {/* Upper block — constrained to the right so it clears the left-side photo */}
            <div className="max-w-[64%]" style={{ marginLeft: "auto" }}>
            {/* License pill */}
            <div className="wc-fade mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/15 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm" style={{ animationDelay: "80ms" }}>
              <span className="text-emerald-400">✔</span> مرخّص من وزارة الصحة - ترخيص {LICENSE}
            </div>

            {/* Headline */}
            <h1 className="wc-fade mt-4 text-[26px] font-extrabold leading-tight text-white" style={{ animationDelay: "140ms" }}>
              علاج طبيعي منزلي
              <br />
              <span className="text-[#67e3d2]">للكبار والصغار</span>
            </h1>
            <p className="wc-fade mt-3 text-[13px] font-medium leading-6 text-white/85" style={{ animationDelay: "200ms" }}>
              جلسات علاج طبيعي وتأهيل احترافية داخل منزلك على يد أخصائيين وأخصائيات مؤهلين — لعلاج آلام العمود الفقري والمفاصل والتأهيل بعد العمليات والجلطات.
            </p>
            </div>

            {/* CTA */}
            <WhatsAppLink
              slug={SLUG}
              href={WHATSAPP_URL}
              conversion
              className="wc-fade mt-5 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-extrabold text-white shadow-xl transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{ animationDelay: "260ms" }}
            >
              <WhatsAppGlyph /> احجز الآن عبر واتساب
            </WhatsAppLink>
            {/* رقم الاتصال ظاهر كنص (يطابق إعلان جوجل للاتصال) — لازم يبان على الصفحة للتحقق */}
            <CallLink
              href={`tel:+${CALL_PHONE}`}
              conversion
              className="wc-fade mt-2.5 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-white/40 bg-white/10 px-6 py-3.5 text-base font-extrabold text-white backdrop-blur transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{ animationDelay: "280ms" }}
            >
              <span className="h-5 w-5">{Ico.phone}</span>
              <span dir="ltr">اتصل الآن · {CALL_PHONE_DISPLAY}</span>
            </CallLink>
            <p className="wc-fade mt-2 flex items-center gap-2 text-[11px] font-semibold text-white/75" style={{ animationDelay: "300ms" }}>
              <span>🔒</span> رد سريع · استشارة مجانية · بدون التزام
            </p>

            {/* Trust mini-cards */}
            <div className="wc-fade mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm" style={{ animationDelay: "360ms" }}>
              {[
                { icon: Ico.shield, t: "موثوقون", s: "مرخصون من وزارة الصحة" },
                { icon: Ico.expert, t: "أخصائيون", s: "مدربون ومؤهلون" },
                { icon: Ico.clock,  t: "متواجدون", s: "24/7" },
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

          {/* Services */}
          <h2 className="text-center text-lg font-extrabold text-[#15599a]">الحالات التي نعالجها</h2>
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
        <div className="mx-auto flex max-w-md items-center justify-between gap-2 px-3 py-2.5">
          <CallLink href={`tel:+${CALL_PHONE}`} conversion className="flex items-center gap-1.5 text-[#15599a]" aria-label="اتصال">
            <span className="h-5 w-5">{Ico.phone}</span>
            <span className="text-[12px] font-extrabold">اتصل بنا</span>
          </CallLink>
          <WhatsAppLink
            slug={SLUG}
            href={WHATSAPP_URL}
            conversion
            className="wc-pulse flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-5 py-4 text-[16px] font-extrabold text-white shadow-lg"
          >
            <WhatsAppGlyph size={24} /> تواصل واتساب الآن
          </WhatsAppLink>
          <a href={WEBSITE_URL} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[#15599a]" aria-label="الموقع">
            <span className="text-base">🌐</span>
            <span className="hidden text-[11px] font-bold xs:inline">watancare.sa</span>
          </a>
        </div>
      </div>
      </div>
    </>
  );
}
