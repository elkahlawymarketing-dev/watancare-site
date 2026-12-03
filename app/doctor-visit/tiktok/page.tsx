import type { Metadata } from "next";
import Script from "next/script";
import { WatanCareLogo } from "../../WatanCareLogo";
import { ExitPopup } from "../../ExitPopup";
import { TrackVisit, WhatsAppLink, CallLink } from "../../Track";

const SLUG = "watancare-doctor-visit-tiktok";
const CONVERSION_ID = "AW-16729893640";

// ─── Business details ────────────────────────────────────────────────────────────
const PHONE = "920015981"; // WhatsApp
const WA_TEXT = encodeURIComponent("السلام عليكم، شاهدت إعلانكم على تيك توك وأرغب بالاستفسار عن زيارة طبيبة منزلية مع ممرضة 🙏");
const WHATSAPP_URL = `https://wa.me/${PHONE}?text=${WA_TEXT}`;
const LICENSE = "1400075347";
const HERO_PHOTO = "/doctor-visit-hero.png";
// ──────────────────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "زيارة طبيبة منزلية مع ممرضة | وطن كير - مرخّص من وزارة الصحة",
  description:
    "زيارة طبيبة منزلية ومعها ممرضة: كشف للحالات الطارئة، تحاليل منزلية، فيتامينات وريدية، ومتابعة الحالات المزمنة — مرخّص من وزارة الصحة.",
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
  emergency: <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="12" r="9"/><path d="M12 7.5v6M12 16.5v.01"/></svg>,
  flask:     <svg viewBox="0 0 24 24" {...sv}><path d="M9 3h6M10 3v6.5L5.5 17a2 2 0 0 0 1.7 3h9.6a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M8.2 14h7.6"/></svg>,
  drop:      <svg viewBox="0 0 24 24" {...sv}><path d="M12 3c3 4 5.5 7 5.5 10.5a5.5 5.5 0 0 1-11 0C6.5 10 9 7 12 3z"/></svg>,
  pulse:     <svg viewBox="0 0 24 24" {...sv}><path d="M3 12h4l2-6 4 12 2-6h6"/></svg>,
  check:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>,
  steth:     <svg viewBox="0 0 24 24" {...sv}><path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M5 3h2M13 3h2"/><path d="M10 17a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="13" r="2"/></svg>,
  home:      <svg viewBox="0 0 24 24" {...sv}><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>,
  shield:    <svg viewBox="0 0 24 24" {...sv}><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9.5 12l1.8 1.8L15 10"/></svg>,
  people:    <svg viewBox="0 0 24 24" {...sv}><circle cx="9" cy="8" r="2.6"/><circle cx="16.5" cy="9" r="2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M15 19a4.5 4.5 0 0 1 5.5-4.4"/></svg>,
  phone:     <svg viewBox="0 0 24 24" {...sv}><path d="M5 4h3l1.5 4.5L7.5 10a11 11 0 0 0 6 6l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>,
  clock:     <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
};

const CATEGORIES: { icon: React.ReactNode; title: string; note?: string; items: string[] }[] = [
  {
    icon: Ico.emergency,
    title: "زيارة طبية - الحالات الطارئة",
    items: ["كشف منزلي عام لأي مشكلة", "مغذي بدون وصفة", "أبر بدون وصفة"],
  },
  {
    icon: Ico.flask,
    title: "تحاليل منزلية",
    items: ["استشارة هاتفية مجانية قبل وبعد التحليل", "وصفة معتمدة مع نتيجة التحليل"],
  },
  {
    icon: Ico.drop,
    title: "فيتامينات وريدية",
    note: "تتطلب حضور دكتورة",
    items: ["حرق الدهون", "بعد التكميم", "نضارة البشرة", "تفتيح"],
  },
  {
    icon: Ico.pulse,
    title: "متابعة الحالات المزمنة",
    items: ["الضغط", "السكر", "القدم السكري", "تنظيف وتغيير أنبوب التغذية", "تغيير وتركيب القسطرة", "تخييط الجروح", "تجبيس / جبيرة"],
  },
];

function WhatsAppGlyph({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01C17.18 3.04 14.69 2 12.04 2z m0 18.13h-.01c-1.52 0-3-.41-4.3-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.35c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23z"/>
    </svg>
  );
}

export default function DoctorVisitLanding() {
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
      <ExitPopup slug={SLUG} whatsappUrl={WHATSAPP_URL} phone={PHONE} service="زيارة الطبيبة المنزلية" />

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
            {/* License pill */}
            <div className="wc-fade inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/15 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm" style={{ animationDelay: "80ms" }}>
              <span className="text-emerald-400">✔</span> مرخّص من وزارة الصحة - ترخيص {LICENSE}
            </div>

            {/* Headline */}
            <h1 className="wc-fade mt-4 text-[26px] font-extrabold leading-tight text-white" style={{ animationDelay: "140ms" }}>
              زيارة طبيبة منزلية
              <br />
              <span className="text-[#67e3d2]">ومعها ممرضة لخدمتك الكاملة</span>
            </h1>
            <p className="wc-fade mt-3 text-[13px] font-medium leading-6 text-white/85" style={{ animationDelay: "200ms" }}>
              من الكشف الطارئ والحقن، للتحاليل والفيتامينات الوريدية، لمتابعة الحالات المزمنة — كل ده جوه بيتك على يد دكتورة وممرضة.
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
              <WhatsAppGlyph /> اطلب الزيارة الآن عبر واتساب
            </WhatsAppLink>
            <p className="wc-fade mt-2 flex items-center gap-2 text-[11px] font-semibold text-white/75" style={{ animationDelay: "300ms" }}>
              <span>🔒</span> رد سريع · استشارة مجانية · بدون التزام
            </p>

            {/* Trust mini-cards */}
            <div className="wc-fade mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm" style={{ animationDelay: "360ms" }}>
              {[
                { icon: Ico.steth, t: "دكتورة وممرضة", s: "في كل زيارة" },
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

          <h2 className="text-center text-lg font-extrabold text-[#15599a]">خدمات الزيارة الطبية</h2>
          <p className="mt-1.5 text-center text-[12px] font-medium text-neutral-500">
            تشمل الزيارة المنزلية الخدمات التالية حسب الحالة
          </p>

          <div className="mt-5 space-y-4">
            {CATEGORIES.map((c, i) => (
              <div
                key={c.title}
                className="wc-fade rounded-2xl border border-[#e3edf2] bg-[#f8fbfc] p-4"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow"
                    style={{ background: "linear-gradient(135deg,#0e7d8f,#15599a)" }}
                  >
                    <span className="h-5.5 w-5.5">{c.icon}</span>
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[14px] font-extrabold leading-tight text-[#15599a]">{c.title}</h3>
                    {c.note && (
                      <span className="mt-0.5 inline-block rounded-full bg-[#f0b429]/20 px-2 py-0.5 text-[9.5px] font-extrabold text-[#8a5a00]">
                        {c.note}
                      </span>
                    )}
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.items.map((it) => (
                    <span
                      key={it}
                      className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#15599a] shadow-sm"
                    >
                      <span className="h-3 w-3 shrink-0" style={{ color: TEAL }}>{Ico.check}</span>
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Dark feature cards */}
          <div className="mt-8 grid grid-cols-3 gap-2.5">
            {[
              { icon: Ico.people, t: "شركة مرخصة", s: "من وزارة الصحة" },
              { icon: Ico.shield, t: "حماية وخصوصية", s: "تامة" },
              { icon: Ico.clock,  t: "استجابة سريعة", s: "وفريق جاهز" },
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
