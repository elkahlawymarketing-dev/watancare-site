import type { Metadata } from "next";
import Script from "next/script";
import Image from "next/image";
import { WatanCareLogo } from "../WatanCareLogo";
import { TrackVisit, WhatsAppLink, CallLink } from "../Track";
import { HomeNav } from "../HomeNav";
import { Reveal } from "../Reveal";
import { TeamMarquee } from "../TeamMarquee";
import { FaqAccordion } from "../FaqAccordion";

const SLUG = "watancare-home-en";
const PHONE = "920015981";
const WA_TEXT = encodeURIComponent("Hello, I'd like to ask about Watan Care's home healthcare services 🙏");
const WHATSAPP_URL = `https://wa.me/${PHONE}?text=${WA_TEXT}`;
const LICENSE = "1400075347";
const TEAL = "#0e7d8f";

export const metadata: Metadata = {
  title: "Watan Care | Licensed Home Healthcare Services",
  description:
    "Watan Care: comprehensive home healthcare — nursing, physiotherapy, health companionship, home lab tests, IV vitamins, and home doctor visits. Licensed by the Ministry of Health.",
};

const CSS = `
@keyframes wcFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes wcFloat  { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes wcRing   { 0% { box-shadow: 0 0 0 0 rgba(37,211,102,.5); } 100% { box-shadow: 0 0 0 14px rgba(37,211,102,0); } }
@keyframes wcBlob   { 0%,100% { transform: translate(0,0) scale(1); } 33% { transform: translate(20px,-15px) scale(1.06); } 66% { transform: translate(-15px,10px) scale(0.96); } }
@keyframes wcSpin   { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.wc-fade { opacity: 0; animation: wcFadeUp .7s ease forwards; }
.wc-float { animation: wcFloat 3.5s ease-in-out infinite; }
.wc-pulse { animation: wcRing 1.8s ease-out infinite; }
.wc-blob { animation: wcBlob 12s ease-in-out infinite; }
.wc-blob-slow { animation: wcBlob 16s ease-in-out infinite reverse; }
.wc-spin-slow { animation: wcSpin 30s linear infinite; }
.wc-reveal { opacity: 0; transform: translateY(28px); transition: opacity .7s ease, transform .7s ease; }
.wc-reveal-in { opacity: 1; transform: none; }
.wc-card { transition: transform .35s ease, box-shadow .35s ease; }
.wc-card:hover { transform: translateY(-6px); box-shadow: 0 18px 34px rgba(14,89,154,.16); }
.wc-svc { position: relative; overflow: hidden; transition: transform .4s cubic-bezier(.2,.8,.2,1), box-shadow .4s ease, border-color .4s ease; }
.wc-svc:hover { transform: translateY(-8px); box-shadow: 0 22px 40px -12px var(--svc-shadow, rgba(14,89,154,.25)); border-color: var(--svc-color, #0e7d8f); }
.wc-svc-icon { transition: transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s ease; }
.wc-svc:hover .wc-svc-icon { transform: scale(1.1) rotate(-6deg); }
.wc-svc-glow { position: absolute; inset: 0; opacity: 0; transition: opacity .4s ease; background: radial-gradient(120px 90px at 15% -10%, var(--svc-color, #0e7d8f), transparent 70%); }
.wc-svc:hover .wc-svc-glow { opacity: .14; }
.wc-svc-arrow { transition: transform .3s ease; }
.wc-svc:hover .wc-svc-arrow { transform: translateX(5px); }
.wc-dotgrid { background-image: radial-gradient(rgba(21,89,154,.14) 1.4px, transparent 1.4px); background-size: 22px 22px; }
.wc-step-num { transition: transform .35s ease, box-shadow .35s ease; }
.wc-step:hover .wc-step-num { transform: scale(1.08); box-shadow: 0 10px 22px -6px rgba(14,89,154,.4); }
.wc-hero-badge { animation: wcFloat 4.5s ease-in-out infinite; animation-delay: .6s; }
.wc-marquee-scroller { overflow-x: auto; scrollbar-width: none; -ms-overflow-style: none; cursor: grab; touch-action: pan-y; user-select: none; -webkit-user-select: none; }
.wc-marquee-scroller::-webkit-scrollbar { display: none; }
.wc-marquee-scroller:active { cursor: grabbing; }
a:focus-visible, button:focus-visible { outline: 2px solid #0e7d8f; outline-offset: 3px; border-radius: 4px; }
@media (prefers-reduced-motion: reduce){ .wc-fade,.wc-float,.wc-pulse,.wc-blob,.wc-blob-slow,.wc-spin-slow,.wc-hero-badge{ animation:none; opacity:1; } .wc-reveal{ opacity:1; transform:none; transition:none; } .wc-svc,.wc-svc-icon,.wc-svc-arrow,.wc-step-num{ transition:none; } }
`;

const sv = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const Ico = {
  home:     <svg viewBox="0 0 24 24" {...sv}><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></svg>,
  shield:   <svg viewBox="0 0 24 24" {...sv}><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /><path d="M9.5 12l1.8 1.8L15 10" /></svg>,
  clock:    <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  coins:    <svg viewBox="0 0 24 24" {...sv}><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" /><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></svg>,
  flask:    <svg viewBox="0 0 24 24" {...sv}><path d="M9 3h6M10 3v6l-4.5 8a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 9V3" /><path d="M7.5 15h9" /></svg>,
  wound:    <svg viewBox="0 0 24 24" {...sv}><path d="M4 12h4l2-4 3 8 2-4h5" /></svg>,
  bones:    <svg viewBox="0 0 24 24" {...sv}><path d="M6 6c-1.5 0-2.5-1-2.5-2.5S4.5 1 6 1s2.5 1 2.5 2.5c0 .8-.4 1.5-1 2l9 9c.5-.6 1.2-1 2-1 1.5 0 2.5 1 2.5 2.5S19 18.5 17.5 18.5 15 17.5 15 16c0-.8.4-1.5 1-2l-9-9c-.5.6-1.2 1-1.5 1z" /></svg>,
  people:   <svg viewBox="0 0 24 24" {...sv}><circle cx="9" cy="8" r="2.6" /><circle cx="16.5" cy="9" r="2" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0M15 19a4.5 4.5 0 0 1 5.5-4.4" /></svg>,
  drop:     <svg viewBox="0 0 24 24" {...sv}><path d="M12 3c3 4 5.5 7 5.5 10.5a5.5 5.5 0 0 1-11 0C6.5 10 9 7 12 3z" /></svg>,
  baby:     <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="8" r="4" /><path d="M6 21c0-4 2.7-6 6-6s6 2 6 6" /></svg>,
  doctor:   <svg viewBox="0 0 24 24" {...sv}><circle cx="12" cy="7" r="3.2" /><path d="M5.5 21a6.5 6.5 0 0 1 13 0" /><path d="M9 13l1.2 2.4L12 12l1.8 3.4L15 13" /></svg>,
  phone:    <svg viewBox="0 0 24 24" {...sv}><path d="M5 4h3l1.5 4.5L7.5 10a11 11 0 0 0 6 6l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>,
  quote:    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.5 6C6.5 6 4 8.5 4 11.5V18h6.5v-6.5H7c0-2.2 1.3-3.5 3.5-3.5V6zm10 0c-3 0-5.5 2.5-5.5 5.5V18H20v-6.5h-3.5c0-2.2 1.3-3.5 3.5-3.5V6z" /></svg>,
  chevron:  <svg viewBox="0 0 24 24" {...sv}><path d="M15 6l-6 6 6 6" /></svg>,
  chat:     <svg viewBox="0 0 24 24" {...sv}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>,
  check:    <svg viewBox="0 0 24 24" {...sv}><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>,
  calendar: <svg viewBox="0 0 24 24" {...sv}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>,
  star:     <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.3 6.9.7-5.2 4.7 1.6 6.8L12 17.6 5.8 21l1.6-6.8-5.2-4.7 6.9-.7z" /></svg>,
  layers:   <svg viewBox="0 0 24 24" {...sv}><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></svg>,
  heart:    <svg viewBox="0 0 24 24" {...sv}><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" /></svg>,
};

const STEPS = [
  { icon: Ico.chat,     title: "Reach out",           desc: "Message us on WhatsApp or call directly and tell us what you need" },
  { icon: Ico.check,    title: "Case assessment",     desc: "Our team identifies the right kind of care and specialty needed" },
  { icon: Ico.calendar, title: "Book a time",         desc: "We agree on the earliest time that works for you, within hours" },
  { icon: Ico.home,     title: "Care arrives at home", desc: "A qualified doctor or nurse arrives at your door, on time" },
];

const SERVICES: {
  href: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  color: string;
  colorSoft: string;
  badge?: string;
  highlights?: string[];
}[] = [
  {
    href: "/nursing", icon: Ico.wound, title: "Home Nursing Care",
    desc: "Wound care, injections, vital-sign monitoring and post-surgery care — by licensed nurses.",
    color: "#0e7d8f", colorSoft: "#e3f4f2", badge: "Most requested",
    highlights: ["Post-surgery care and dressing changes", "Injections and vital-sign monitoring", "Weekly follow-up visits"],
  },
  { href: "/physio", icon: Ico.bones, title: "Home Physiotherapy", desc: "Rehabilitation and physiotherapy sessions with qualified specialists at your home.", color: "#2563eb", colorSoft: "#e7edfd" },
  { href: "/companion", icon: Ico.people, title: "Home Health Companion", desc: "Professional health companionship for the elderly and patients, around the clock.", color: "#4f46e5", colorSoft: "#eae8fc", badge: "Most requested" },
  { href: "/lab", icon: Ico.flask, title: "Home Lab Tests", desc: "Sample collection from your home, with certified results within 24 hours.", color: "#0891b2", colorSoft: "#e1f4f8" },
  { href: "/vitamins", icon: Ico.drop, title: "IV Vitamin Therapy", desc: "IV vitamin sessions supervised by a doctor and nurse, at your home.", color: "#7c3aed", colorSoft: "#efe8fc" },
  { href: "/baby-care", icon: Ico.baby, title: "Newborn & Baby Care", desc: "A specialized nurse to monitor feeding, weight, and newborn care.", color: "#be123c", colorSoft: "#fbe6ec" },
  { href: "/doctor-visit", icon: Ico.doctor, title: "Home Doctor Visit with Nurse", desc: "In-home medical exams for urgent and chronic cases, with a full care team.", color: "#b45309", colorSoft: "#faf0e2" },
];

const WHY_US = [
  { icon: Ico.shield, title: "Ministry of Health licensed", desc: `License No. ${LICENSE} — trusted, safe care` },
  { icon: Ico.doctor, title: "Qualified, experienced team", desc: "Certified doctors, nurses and specialists" },
  { icon: Ico.clock,  title: "Available around the clock",  desc: "We come to you at the time that suits you" },
  { icon: Ico.coins,  title: "Competitive pricing",          desc: "Clear pricing with no hidden fees" },
  { icon: Ico.layers, title: "Comprehensive care",           desc: "Every home health service under one roof" },
  { icon: Ico.heart,  title: "Personalized solutions",       desc: "A care plan tailored to each patient's needs" },
];

const STATS = [
  { value: "1,400+", label: "families served" },
  { value: "24/7", label: "always available" },
  { value: "7+", label: "integrated home health services" },
  { value: "100%", label: "Ministry of Health licensed" },
];

const TEAM = [
  { photo: "/team/physio-2.jpg", name: "Physiotherapist" },
  { photo: "/team/physio-1.jpg", name: "Physiotherapist" },
  { photo: "/team/doctor-1.jpg", name: "Home Doctor" },
  { photo: "/team/physio-3.jpg", name: "Physiotherapist" },
];

const COMPANION_TEAM = [
  { photo: "/team/companion-filipino-1.jpg", name: "Health Companion" },
  { photo: "/team/companion-filipino-2.jpg", name: "Health Companion" },
  { photo: "/team/companion-pakistani-1.jpg", name: "Health Companion" },
  { photo: "/team/companion-pakistani-2.jpg", name: "Health Companion" },
  { photo: "/team/companion-indonesian.jpg", name: "Health Companion" },
  { photo: "/team/companion-kenyan-1.jpg", name: "Health Companion" },
  { photo: "/team/companion-kenyan-2.jpg", name: "Health Companion" },
];

const TESTIMONIALS = [
  { name: "Umm Abdullah", role: "Health Companion", text: "The nurse was very professional and gentle with my mother. Watan Care's team is quick to respond and well organized with appointments." },
  { name: "Khalid Al-Otaibi", role: "Home Physiotherapy", text: "I benefited from the physiotherapy sessions after my surgery — the specialist arrived exactly on time and the results were excellent." },
  { name: "Sarah Al-Qahtani", role: "Home Lab Tests", text: "They sent a technician to draw the sample at home and the results arrived quickly, with the doctor explaining everything. A very comfortable experience." },
];

const FAQS = [
  { q: "What services does Watan Care offer?", a: "We offer comprehensive home healthcare: home nursing, physiotherapy, health companionship, home lab tests, IV vitamin therapy, newborn care, and home doctor visits." },
  { q: "Is Watan Care licensed by the Ministry of Health?", a: `Yes, Watan Care is fully licensed by the Saudi Ministry of Health under license number ${LICENSE}.` },
  { q: "Are your healthcare specialists licensed and qualified?", a: "Yes, all of our healthcare specialists are fully licensed and certified: nurses, physiotherapists, and caregivers who go through a thorough vetting process to ensure the highest standards of care." },
  { q: "Do you provide specialized care for specific medical conditions?", a: "Yes, we provide specialized care for a variety of conditions, including but not limited to: post-surgery care, stroke rehabilitation, diabetes management, Alzheimer's and dementia care, and chronic illness care." },
  { q: "Which areas do you cover?", a: "We cover most neighborhoods in Riyadh, and we are continuously expanding to cover more cities soon." },
  { q: "How long does it take to get service?", a: "After contacting us on WhatsApp, our team arrives within a few hours depending on team availability and your location." },
  { q: "How do I book an appointment?", a: "You can book easily by tapping the WhatsApp button anywhere on the page, or by calling us directly." },
  { q: "How is the cost of services calculated?", a: "We offer flexible payment options that match each patient's care plan, and during the consultation we'll walk you through the cost of services in detail." },
  { q: "What is your policy for rescheduling or cancelling a visit?", a: "If you need to reschedule or cancel an appointment, please contact us at least 24 hours in advance to avoid any cancellation fees, and we'll work with you to rebook at the earliest possible time." },
  { q: "What procedures do you follow to ensure patient safety?", a: "Patient safety is our top priority; all of our healthcare specialists follow strict infection-control protocols, including regular hand hygiene and appropriate use of personal protective equipment (PPE), while staying current with the latest Saudi Ministry of Health guidelines." },
];

export default function WatanCareHomeEn() {
  return (
    <>
      <Script src="https://www.googletagmanager.com/gtag/js?id=AW-16729893640" strategy="afterInteractive" />
      <Script id="gtag-config" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'AW-16729893640');
      `}</Script>
      <style>{CSS}</style>
      <TrackVisit slug={SLUG} />

      <div id="top" className="min-h-screen w-full bg-white" dir="ltr">
        <HomeNav whatsappUrl={WHATSAPP_URL} slug={SLUG} lang="en" switchHref="/" />

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section
          className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40"
          style={{ background: "linear-gradient(160deg,#0e7d8f 0%,#13608f 45%,#163f7e 100%)" }}
        >
          <div className="wc-blob pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="wc-blob-slow pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-[#67e3d2]/15 blur-3xl" />

          <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-5 md:flex-row md:gap-14">
            {/* Text block */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="wc-fade text-3xl font-extrabold leading-tight text-white md:text-[42px]" style={{ animationDelay: "100ms" }}>
                Home healthcare
                <br />
                <span className="text-[#8ff0e3]">that puts your mind at ease</span>
              </h1>
              <p className="wc-fade mx-auto mt-4 max-w-xl text-[15px] font-medium leading-7 text-white/85 md:mx-0" style={{ animationDelay: "180ms" }}>
                A qualified medical team of doctors and nurses comes to your home: nursing, physiotherapy, health companionship, lab tests and IV vitamins — with high quality and complete privacy.
              </p>
              <div className="wc-fade mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/15 px-3.5 py-1.5 text-[12px] font-bold text-white backdrop-blur-sm" style={{ animationDelay: "220ms" }}>
                <span className="text-emerald-400">✔</span> Ministry of Health Licensed — License {LICENSE}
              </div>

              <div className="wc-fade mt-7 flex flex-col items-center gap-3 sm:flex-row md:justify-start" style={{ animationDelay: "260ms" }}>
                <WhatsAppLink
                  slug={SLUG}
                  href={WHATSAPP_URL}
                  conversion
                  className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-7 py-4 text-[15px] font-extrabold text-white shadow-xl transition-transform hover:scale-[1.03] active:scale-[0.98] sm:w-auto"
                >
                  Chat on WhatsApp Now
                </WhatsAppLink>
                <CallLink
                  href={`tel:+${PHONE}`}
                  conversion
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-4 text-[15px] font-extrabold text-white backdrop-blur-sm transition-transform hover:scale-[1.03] active:scale-[0.98] sm:w-auto"
                >
                  <span className="h-5 w-5">{Ico.phone}</span> Call Us
                </CallLink>
              </div>

              {/* Trust mini-cards */}
              <div className="wc-fade mt-8 grid grid-cols-3 gap-3 sm:max-w-md sm:mx-auto md:mx-0" style={{ animationDelay: "340ms" }}>
                {[
                  { icon: Ico.home, t: "Home visits" },
                  { icon: Ico.clock, t: "Fast response" },
                  { icon: Ico.shield, t: "Full privacy" },
                ].map((b) => (
                  <div key={b.t} className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/15 bg-white/10 px-2 py-3 text-center text-white backdrop-blur-sm">
                    <span className="h-6 w-6 text-[#9ff0e3]">{b.icon}</span>
                    <span className="text-[11px] font-bold">{b.t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero photo */}
            <div className="wc-float relative flex flex-1 items-center justify-center">
              <div className="wc-spin-slow absolute h-64 w-64 rounded-full border-2 border-dashed border-white/20 md:h-80 md:w-80" />
              <div className="relative aspect-[3/2] w-full max-w-lg overflow-hidden rounded-[28px] shadow-2xl ring-4 ring-white/15">
                <Image
                  src="/hero-team.jpg"
                  alt="Watan Care medical team — nurse, male nurse, and doctor"
                  fill
                  sizes="(max-width: 768px) 90vw, 512px"
                  priority
                  className="object-cover"
                  style={{ objectPosition: "50% 30%" }}
                />
                <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(11,42,74,0) 55%, rgba(11,42,74,.55) 100%)" }} />
              </div>
              {/* Floating social-proof badge */}
              <div className="wc-hero-badge absolute -bottom-4 -right-2 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-2xl md:-bottom-6 md:-right-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full text-white" style={{ background: "linear-gradient(135deg,#0e7d8f,#15599a)" }}>
                  <span className="h-5 w-5">{Ico.people}</span>
                </span>
                <div className="text-left">
                  <p className="text-sm font-extrabold text-[#15599a] leading-none">1,400+</p>
                  <p className="mt-1 text-[10px] font-bold text-neutral-500 leading-none whitespace-nowrap">happy families served</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SERVICES ─────────────────────────────────────────────────────── */}
        <section id="services" className="relative overflow-hidden py-16 md:py-24">
          <div className="wc-dotgrid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
          <div className="wc-blob pointer-events-none absolute -top-16 -left-24 h-72 w-72 rounded-full bg-[#0e7d8f]/[0.06] blur-3xl" />
          <div className="wc-blob-slow pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[#4f46e5]/[0.06] blur-3xl" />

          <div className="relative mx-auto max-w-6xl px-5">
            <Reveal className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0e7d8f]/20 bg-[#0e7d8f]/[0.06] px-3.5 py-1.5 text-[12px] font-extrabold text-[#0e7d8f]">
                🩺 Our Services
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#15599a] md:text-3xl">Comprehensive Home Healthcare</h2>
              <p className="mt-2 text-sm font-medium text-neutral-500">Choose the service that fits your needs and reach out directly</p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-fr">
              {SERVICES.map((s, i) => {
                const feature = i === 0;
                return (
                  <Reveal key={s.href} delay={i * 70} className={feature ? "sm:col-span-2 lg:col-span-2" : ""}>
                    <a
                      href={s.href}
                      style={{ ["--svc-color" as string]: s.color, ["--svc-shadow" as string]: `${s.color}33` }}
                      className={`wc-svc group flex h-full flex-col rounded-2xl border border-[#e3edf2] bg-white p-6 shadow-sm ${
                        feature ? "sm:flex-row sm:items-center sm:gap-8 lg:p-8" : ""
                      }`}
                    >
                      <div className="wc-svc-glow" />
                      {s.badge && (
                        <span
                          className="absolute right-5 top-5 rounded-full px-2.5 py-1 text-[10px] font-extrabold text-white shadow-sm"
                          style={{ background: s.color }}
                        >
                          {s.badge}
                        </span>
                      )}

                      <div className={feature ? "sm:shrink-0" : ""}>
                        <span
                          className="wc-svc-icon relative flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg"
                          style={{ background: `linear-gradient(135deg,${s.color},${s.color}cc)`, boxShadow: `0 10px 24px -8px ${s.color}80` }}
                        >
                          <span className="h-7 w-7">{s.icon}</span>
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col">
                        <h3 className="mt-4 text-[16px] font-extrabold text-[#15599a] sm:mt-0" style={feature ? { color: s.color, fontSize: 19 } : undefined}>
                          {s.title}
                        </h3>
                        <p className="mt-1.5 flex-1 text-[13px] font-medium leading-6 text-neutral-500">{s.desc}</p>

                        {feature && s.highlights && (
                          <ul className="mt-3 grid gap-1.5 sm:grid-cols-1">
                            {s.highlights.map((h) => (
                              <li key={h} className="flex items-center gap-2 text-[12.5px] font-semibold text-neutral-600">
                                <span
                                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] text-white"
                                  style={{ background: s.color }}
                                >
                                  ✓
                                </span>
                                {h}
                              </li>
                            ))}
                          </ul>
                        )}

                        <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-extrabold" style={{ color: s.color }}>
                          Learn more
                          <span className="wc-svc-arrow h-4 w-4">{Ico.chevron}</span>
                        </span>
                      </div>
                    </a>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
        <section id="how-it-works" className="bg-[#f7fafc] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0e7d8f]/20 bg-white px-3.5 py-1.5 text-[12px] font-extrabold text-[#0e7d8f]">
                🗺️ Your Journey With Us
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#15599a] md:text-3xl">How does it work?</h2>
              <p className="mt-2 text-sm font-medium text-neutral-500">Four simple steps between you and trusted home healthcare</p>
            </Reveal>

            <div className="relative mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="pointer-events-none absolute top-7 left-[12%] right-[12%] hidden h-0.5 lg:block" style={{ background: "repeating-linear-gradient(to right, #0e7d8f55 0 10px, transparent 10px 20px)" }} />
              {STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 90} className="wc-step relative text-center">
                  <div className="relative mx-auto flex flex-col items-center">
                    <span
                      className="wc-step-num relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg"
                      style={{ background: "linear-gradient(135deg,#0e7d8f,#15599a)" }}
                    >
                      <span className="h-6 w-6">{s.icon}</span>
                    </span>
                    <span
                      className="absolute -top-2 -right-2 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#f7fafc] bg-[#8ff0e3] text-[11px] font-extrabold text-[#0b2a4a]"
                    >
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[15px] font-extrabold text-[#15599a]">{s.title}</h3>
                  <p className="mt-1.5 text-[12.5px] font-medium leading-6 text-neutral-500">{s.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY US ───────────────────────────────────────────────────────── */}
        <section id="why-us" className="relative overflow-hidden py-16 md:py-24" style={{ background: "linear-gradient(120deg,#0e7d8f,#163f7e)" }}>
          <div className="wc-blob pointer-events-none absolute -top-20 left-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative mx-auto max-w-6xl px-5">
            <Reveal className="text-center">
              <h2 className="text-2xl font-extrabold text-white md:text-3xl">What makes Watan Care different?</h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3">
              {WHY_US.map((w, i) => (
                <Reveal key={w.title} delay={i * 90}>
                  <div className="relative flex h-full flex-col items-center rounded-2xl border border-white/15 bg-white/10 p-5 text-center backdrop-blur-sm">
                    <span className="absolute right-3 top-3 text-[11px] font-extrabold text-white/25">0{i + 1}</span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-[#9ff0e3]">
                      <span className="h-6 w-6">{w.icon}</span>
                    </span>
                    <h3 className="mt-3 text-[14px] font-extrabold text-white">{w.title}</h3>
                    <p className="mt-1 text-[12px] font-medium leading-5 text-white/75">{w.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Stats row */}
            <Reveal delay={300} className="mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-10 md:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="text-center text-white">
                  <p className="text-2xl font-extrabold md:text-3xl">{s.value}</p>
                  <p className="mt-1 text-[12px] font-semibold text-white/75">{s.label}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ── TEAM ─────────────────────────────────────────────────────────── */}
        <section id="team" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <Reveal className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0e7d8f]/20 bg-[#0e7d8f]/[0.06] px-3.5 py-1.5 text-[12px] font-extrabold text-[#0e7d8f]">
              👥 Our Team
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#15599a] md:text-3xl">Meet Our Team</h2>
            <p className="mt-2 text-sm font-medium text-neutral-500">Qualified doctors, nurses and specialists, licensed by the Ministry of Health</p>
          </Reveal>

          <Reveal>
            <div className="mt-10">
              <h3 className="mb-3 text-center text-[13px] font-extrabold text-neutral-500">Medical Team</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {TEAM.map((m) => (
                  <div key={m.photo} className="wc-card w-[150px] shrink-0 overflow-hidden rounded-2xl border border-[#e3edf2] bg-white shadow-sm">
                    <div className="relative aspect-[3/4] w-full">
                      <Image src={m.photo} alt={m.name} fill sizes="150px" className="object-cover" style={{ objectPosition: "50% 15%" }} />
                    </div>
                    <p className="px-2 py-2.5 text-center text-[12px] font-bold text-[#15599a]">{m.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-10">
              <h3 className="mb-3 text-center text-[13px] font-extrabold text-neutral-500">Health Companions</h3>
              <TeamMarquee team={COMPANION_TEAM} />
            </div>
          </Reveal>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
        <section id="testimonials" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <Reveal className="text-center">
            <h2 className="text-2xl font-extrabold text-[#15599a] md:text-3xl">What our clients say</h2>
            <p className="mt-2 text-sm font-medium text-neutral-500">Real experiences from families who used Watan Care's services</p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <div className="wc-card flex h-full flex-col rounded-2xl border border-[#e3edf2] bg-[#f7fafc] p-6">
                  <div className="flex items-center justify-between">
                    <span className="h-7 w-7" style={{ color: TEAL }}>{Ico.quote}</span>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, si) => (
                        <span key={si} className="h-3.5 w-3.5">{Ico.star}</span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 flex-1 text-[13px] font-medium leading-6 text-neutral-600">{t.text}</p>
                  <div className="mt-4 flex items-center gap-3 border-t border-[#e3edf2] pt-4">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white"
                      style={{ background: "linear-gradient(135deg,#0e7d8f,#15599a)" }}
                    >
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-[13px] font-extrabold text-[#15599a]">{t.name}</p>
                      <p className="text-[11px] font-semibold text-neutral-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────────── */}
        <section id="faq" className="bg-[#f7fafc] py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-5">
            <Reveal className="text-center">
              <h2 className="text-2xl font-extrabold text-[#15599a] md:text-3xl">Frequently Asked Questions</h2>
            </Reveal>
            <div className="mt-8">
              <Reveal>
                <FaqAccordion items={FAQS} />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── CTA BANNER ───────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden py-16" style={{ background: "linear-gradient(135deg,#0e7d8f,#15599a)" }}>
          <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-5 px-5 text-center">
            <Reveal>
              <h2 className="text-2xl font-extrabold text-white md:text-3xl">Need home healthcare today?</h2>
              <p className="mt-2 text-[14px] font-medium text-white/85">Our team is ready to answer your questions and arrange the earliest possible visit</p>
              <WhatsAppLink
                slug={SLUG}
                href={WHATSAPP_URL}
                conversion
                className="wc-pulse mt-6 inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-8 py-4 text-[15px] font-extrabold text-white shadow-xl transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                Contact Us Now
              </WhatsAppLink>
            </Reveal>
          </div>
        </section>

        {/* ── FOOTER ───────────────────────────────────────────────────────── */}
        <footer className="bg-[#0b2a4a] pb-24 pt-14 text-white md:pb-14">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 md:grid-cols-3">
            <div>
              <div className="inline-block rounded-xl bg-white p-2.5">
                <WatanCareLogo size="sm" />
              </div>
              <p className="mt-4 max-w-xs text-[13px] font-medium leading-6 text-white/70">
                A home healthcare company licensed by the Ministry of Health, delivering our services to the highest standards of quality and safety.
              </p>
            </div>
            <div>
              <h4 className="text-[14px] font-extrabold text-white/90">Our Services</h4>
              <ul className="mt-3 space-y-2">
                {SERVICES.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className="text-[13px] font-medium text-white/65 transition-colors hover:text-white">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[14px] font-extrabold text-white/90">Contact Us</h4>
              <ul className="mt-3 space-y-2 text-[13px] font-medium text-white/65">
                <li>Phone / WhatsApp: {PHONE}</li>
                <li>Email: info@watancare.sa</li>
                <li>Ministry of Health License: {LICENSE}</li>
                <li>Al Sahafa, Al Thumamah Road, Riyadh</li>
              </ul>
            </div>
          </div>
          <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-5 pt-6 text-center text-[12px] font-semibold text-white/50">
            © {new Date().getFullYear()} Watan Care · All rights reserved
          </div>
        </footer>

        {/* ── Floating action buttons (mobile) ────────────────────────────── */}
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-white/95 backdrop-blur md:hidden">
          <div className="mx-auto flex max-w-md items-center justify-between gap-2 px-4 py-2.5">
            <a href={`tel:${PHONE}`} className="flex items-center gap-1.5 text-[#15599a]" aria-label="Call">
              <span className="h-5 w-5">{Ico.phone}</span>
              <span className="text-[12px] font-extrabold">Call</span>
            </a>
            <WhatsAppLink
              slug={SLUG}
              href={WHATSAPP_URL}
              conversion
              className="wc-pulse flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3.5 text-[14px] font-extrabold text-white shadow-lg"
            >
              Chat on WhatsApp Now
            </WhatsAppLink>
          </div>
        </div>

        {/* Floating buttons (desktop) */}
        <div className="fixed bottom-6 right-6 z-50 hidden flex-col gap-3 md:flex">
          <a
            href={`tel:+${PHONE}`}
            aria-label="Call"
            className="flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-110"
            style={{ background: TEAL }}
          >
            <span className="h-6 w-6">{Ico.phone}</span>
          </a>
        </div>
        <div className="fixed bottom-6 left-6 z-50 hidden md:block">
          <WhatsAppLink
            slug={SLUG}
            href={WHATSAPP_URL}
            conversion
            className="wc-pulse flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden>
              <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01C17.18 3.04 14.69 2 12.04 2z m0 18.13h-.01c-1.52 0-3-.41-4.3-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.35c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23z" />
            </svg>
          </WhatsAppLink>
        </div>
      </div>
    </>
  );
}
