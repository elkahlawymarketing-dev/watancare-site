import type { Metadata } from "next";
import { WatanCareLogo } from "../../WatanCareLogo";
import { ExitPopup } from "../../ExitPopup";
import { PackageAccordion } from "../PackageAccordion";
import { TrackVisit, WhatsAppLink } from "../../Track";

const SLUG = "watancare-lab-tiktok";

// ─── Business details ────────────────────────────────────────────────────────────
const PHONE = "920015981"; // WhatsApp
const WA_TEXT = encodeURIComponent("السلام عليكم، شاهدت إعلانكم على تيك توك وأرغب بالاستفسار عن خدمة التحاليل المنزلية 🙏");
const WHATSAPP_URL = `https://wa.me/${PHONE}?text=${WA_TEXT}`;
const WEBSITE_URL = "https://watancare.sa/";
const LICENSE = "1400075347";
// ──────────────────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "التحاليل المنزلية | وطن كير - مرخّص من وزارة الصحة",
  description:
    "تحاليل طبية منزلية دقيقة وموثوقة — سحب العينة من منزلك والنتائج خلال 24 ساعة. مرخّص من وزارة الصحة. تواصل عبر واتساب الآن.",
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
  drop:    <svg viewBox="0 0 24 24" {...sv}><path d="M12 3c3 4 5.5 7 5.5 10.5a5.5 5.5 0 0 1-11 0C6.5 10 9 7 12 3z"/></svg>,
  hair:    <svg viewBox="0 0 24 24" {...sv}><path d="M5 20c0-7 3-13 7-13s7 6 7 13"/><path d="M8 20c0-6 1.5-10 4-10s4 4 4 10"/></svg>,
  flask:   <svg viewBox="0 0 24 24" {...sv}><path d="M9 3h6M10 3v6l-4.5 8a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7.5 15h9"/></svg>,
  clock:   <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  home:    <svg viewBox="0 0 24 24" {...sv}><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>,
  shield:  <svg viewBox="0 0 24 24" {...sv}><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9.5 12l1.8 1.8L15 10"/></svg>,
  people:  <svg viewBox="0 0 24 24" {...sv}><circle cx="9" cy="8" r="2.6"/><circle cx="16.5" cy="9" r="2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M15 19a4.5 4.5 0 0 1 5.5-4.4"/></svg>,
  phone:   <svg viewBox="0 0 24 24" {...sv}><path d="M5 4h3l1.5 4.5L7.5 10a11 11 0 0 0 6 6l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>,
  coins:   <svg viewBox="0 0 24 24" {...sv}><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>,
  expert:  <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="8" r="3.2"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/><path d="M12 4.8v.01M10.6 6.2h2.8"/></svg>,
  lock:    <svg viewBox="0 0 24 24" {...sv}><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>,
  steth:   <svg viewBox="0 0 24 24" {...sv}><path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M5 3h2M13 3h2"/><path d="M10 17a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="13" r="2"/></svg>,
};

function WhatsAppGlyph({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01C17.18 3.04 14.69 2 12.04 2z m0 18.13h-.01c-1.52 0-3-.41-4.3-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.35c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23z"/>
    </svg>
  );
}

export default function LabLanding() {
  return (
    <div className="wc-font-ar min-h-screen w-full bg-neutral-100" dir="rtl">
      <style>{CSS}</style>
      <TrackVisit slug={SLUG} />
      <ExitPopup slug={SLUG} whatsappUrl={WHATSAPP_URL} phone={PHONE} service="التحاليل المنزلية" />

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
              backgroundImage: `url(/lab-hero.png)`,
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
            <div className="wc-fade mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/15 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm" style={{ animationDelay: "80ms" }}>
              <span className="text-emerald-400">✔</span> مرخّص من وزارة الصحة - ترخيص {LICENSE}
            </div>

            {/* Headline */}
            <h1 className="wc-fade mt-4 text-[28px] font-extrabold leading-tight text-white" style={{ animationDelay: "140ms" }}>
              التحاليل المنزلية
              <br />
              <span className="text-[#67e3d2]">سحب العينة من منزلك</span>
            </h1>
            <p className="wc-fade mt-3 text-[13px] font-medium leading-6 text-white/85" style={{ animationDelay: "200ms" }}>
              تحاليل طبية دقيقة وموثوقة بأحدث الأجهزة — فنّي مختص يأتي إليك في منزلك لسحب العينة، والنتائج معتمدة خلال 24 ساعة.
            </p>
            </div>

            {/* CTA */}
            <WhatsAppLink
              slug={SLUG}
              href={WHATSAPP_URL}
              className="wc-fade mt-5 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-extrabold text-white shadow-xl transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{ animationDelay: "260ms" }}
            >
              <WhatsAppGlyph /> احجز تحليلك الآن عبر واتساب
            </WhatsAppLink>
            <p className="wc-fade mt-2 flex items-center gap-2 text-[11px] font-semibold text-white/75" style={{ animationDelay: "300ms" }}>
              <span>🔒</span> رد سريع · سحب آمن ومعقّم · خصوصية تامة
            </p>

            {/* Trust mini-cards */}
            <div className="wc-fade mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm" style={{ animationDelay: "360ms" }}>
              {[
                { icon: Ico.home,  t: "في منزلك", s: "سحب العينة بالمنزل" },
                { icon: Ico.clock, t: "نتائج سريعة", s: "خلال 24 ساعة" },
                { icon: Ico.shield, t: "معتمدة", s: "مرخصة من وزارة الصحة" },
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

          {/* ⭐ Highlighted feature: medical follow-up with a doctor */}
          <div
            className="relative overflow-hidden rounded-2xl p-[1.5px] shadow-md"
            style={{ background: "linear-gradient(120deg,#f0b429,#0e7d8f)" }}
          >
            <div className="rounded-2xl bg-white px-4 py-4">
              <span className="absolute left-3 top-3 rounded-full bg-[#f0b429] px-2.5 py-0.5 text-[9px] font-extrabold text-[#5a3d00]">
                ميزة حصرية
              </span>
              <div className="flex items-center gap-3">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white shadow"
                  style={{ background: "linear-gradient(135deg,#0e7d8f,#15599a)" }}
                >
                  <span className="h-7 w-7">{Ico.steth}</span>
                </span>
                <div className="min-w-0">
                  <h3 className="text-[15px] font-extrabold leading-tight text-[#15599a]">
                    متابعة طبية مع طبيبة 👩‍⚕️
                  </h3>
                  <p className="mt-1 text-[12px] font-semibold leading-snug text-neutral-600">
                    استشارة <span className="font-extrabold text-[#0e7d8f]">قبل</span> التحليل لاختيار الأنسب لحالتك، وقراءة وتفسير النتائج <span className="font-extrabold text-[#0e7d8f]">بعدها</span> — مع كل باقة.
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#fff4d6] px-2.5 py-1 text-[11px] font-extrabold text-[#b97700]">
                    🎁 مجاناً لفترة محدودة
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Featured packages — always open ─────────────────────── */}
          {[
            {
              title: "باقة الفحص الشامل",
              tests: [
                "صورة دم كاملة","فحص البول الشامل","فحص اليوريا بالدم","فحص الكرياتنين بالدم",
                "انزيمات الكبد ALT","انزيمات الكبد AST","فحص فيتامين د","فحص فيتامين ب 12",
                "فحص الهرمون المحفز للغدة الدرقية","فحص مستوى الكالسيوم في الدم",
                "فحص مستوى الكوليسترول في الدم","فحص الكوليسترول الضار","فحص الكوليسترول النافع",
                "فحص مستوى الدهون الثلاثية في الدم","فحص السكر التراكمي","فحص مخزون الحديد بالدم",
                "فحص حمض اليوريك في الدم","فحص السكر الصائم في الدم",
                "فحص سرعة ترسيب كرات الدم الحمراء","فحص البروتين المتفاعل C",
              ],
              notes: ["الصيام من 10 إلى 12 ساعة قبل أخذ العينة.", "النتيجة بعد 24 ساعة."],
            },
            {
              title: "باقة تساقط الشعر",
              tests: [
                "صورة دم كاملة","فحص فيتامين د","فحص فيتامين ب 12",
                "فحص الزنك","فحص الهرمون المحفز للغدة الدرقية","فحص مخزون الحديد بالدم",
              ],
              notes: ["التحليل لا يتطلب الصيام.", "النتائج متاحة بعد 24 ساعة."],
            },
          ].map((pkg) => (
            <div key={pkg.title} className="mt-6 overflow-hidden rounded-2xl border border-[#cfe0e8] bg-[#f1f6f9]">
              {/* Header */}
              <div
                className="flex items-center justify-center gap-2 px-4 py-3"
                style={{ background: "linear-gradient(135deg,#0e7d8f,#15599a)" }}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 3h6M10 3v6l-4.5 8a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7.5 15h9"/>
                </svg>
                <h3 className="text-[15px] font-extrabold text-white">{pkg.title}</h3>
              </div>
              {/* Tests */}
              <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 px-4 py-3">
                {pkg.tests.map((t) => (
                  <li key={t} className="flex items-start gap-1.5">
                    <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: TEAL }} />
                    <span className="text-[11px] font-semibold leading-snug text-[#1d4f7e]">{t}</span>
                  </li>
                ))}
              </ul>
              {/* Notes */}
              <div className="mx-4 mb-4 space-y-1 rounded-xl border border-dashed border-[#dbe7ee] bg-white px-3 py-2.5">
                {pkg.notes.map((n) => (
                  <p key={n} className="text-[10.5px] font-bold leading-snug text-[#0e7d8f]">• {n}</p>
                ))}
              </div>
            </div>
          ))}

          {/* All packages grid */}
          <h2 className="mt-8 text-center text-lg font-extrabold text-[#15599a]">باقاتنا المميزة</h2>
          <p className="mt-1 text-center text-[11px] font-semibold text-neutral-500">اضغط على أي باقة لعرض التحاليل المشمولة</p>
          <PackageAccordion />

          {/* Why choose */}
          <h2 className="mt-9 text-center text-lg font-extrabold text-[#15599a]">لماذا تختار وطن كير؟</h2>
          <div className="mt-4 grid grid-cols-5 gap-1 rounded-2xl bg-[#f1f6f9] px-2 py-4">
            {[
              { icon: Ico.steth,  label: "متابعة مع طبيبة" },
              { icon: Ico.home,   label: "سحب من المنزل" },
              { icon: Ico.clock,  label: "نتائج خلال 24 ساعة" },
              { icon: Ico.coins,  label: "أسعار تنافسية" },
              { icon: Ico.lock,   label: "خصوصية تامة" },
            ].map((w) => (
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

          {/* Footer banner */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/lab-footer.png"
            alt="وطن كير — رعاية تطمئن في منزلك، سحب العينات المنزلية مرخّص من وزارة الصحة"
            className="mt-8 w-full rounded-2xl shadow-sm"
          />

          <p className="mt-6 text-center text-[12px] font-semibold text-[#5b86b3]">
            زيارة منزلية في جميع أحياء الرياض
          </p>
        </div>
      </div>

      {/* ── Sticky footer bar ────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2 px-3 py-2.5">
          <a href={`tel:${PHONE}`} className="flex items-center gap-1.5 text-[#15599a]" aria-label="اتصال">
            <span className="h-5 w-5">{Ico.phone}</span>
            <span className="text-[12px] font-extrabold">{PHONE}</span>
          </a>
          <WhatsAppLink
            slug={SLUG}
            href={WHATSAPP_URL}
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
  );
}
