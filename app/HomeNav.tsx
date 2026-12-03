"use client";

import { useEffect, useState } from "react";
import { WatanCareLogo } from "./WatanCareLogo";
import { WhatsAppLink } from "./Track";

const NAV_LINKS: Record<"ar" | "en", { href: string; label: string }[]> = {
  ar: [
    { href: "#services", label: "خدماتنا" },
    { href: "#how-it-works", label: "كيف نعمل" },
    { href: "#why-us", label: "لماذا نحن" },
    { href: "#team", label: "فريقنا" },
    { href: "#testimonials", label: "آراء عملائنا" },
    { href: "#faq", label: "الأسئلة الشائعة" },
    { href: "/articles", label: "المقالات" },
  ],
  en: [
    { href: "#services", label: "Services" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#why-us", label: "Why Us" },
    { href: "#team", label: "Our Team" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#faq", label: "FAQ" },
  ],
};

const CTA_LABEL: Record<"ar" | "en", string> = { ar: "تواصل واتساب", en: "Chat on WhatsApp" };
const MENU_LABEL: Record<"ar" | "en", string> = { ar: "القائمة", en: "Menu" };
const SWITCH_LABEL: Record<"ar" | "en", string> = { ar: "EN", en: "عربي" };

export function HomeNav({
  whatsappUrl,
  slug,
  lang = "ar",
  switchHref,
}: {
  whatsappUrl: string;
  slug: string;
  lang?: "ar" | "en";
  switchHref?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const links = NAV_LINKS[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-white/95 shadow-md backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-2">
          <div
            className={`overflow-hidden rounded-xl transition-shadow ${scrolled ? "shadow" : ""}`}
            style={{ background: scrolled ? "transparent" : "#fff", padding: scrolled ? 0 : 4 }}
          >
            <WatanCareLogo size="sm" />
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-bold transition-colors ${
                scrolled ? "text-[#15599a] hover:text-[#0e7d8f]" : "text-white/90 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {switchHref && (
            <a
              href={switchHref}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                scrolled
                  ? "border-[#15599a]/25 text-[#15599a] hover:bg-[#15599a]/5"
                  : "border-white/30 text-white hover:bg-white/10"
              }`}
            >
              {SWITCH_LABEL[lang]}
            </a>
          )}
          <WhatsAppLink
            slug={slug}
            href={whatsappUrl}
            conversion
            className="rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-extrabold text-white shadow-md transition-transform hover:scale-105 active:scale-95"
          >
            {CTA_LABEL[lang]}
          </WhatsAppLink>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2 md:hidden">
          {switchHref && (
            <a
              href={switchHref}
              className={`rounded-full border px-2.5 py-1 text-[11px] font-extrabold ${
                scrolled ? "border-[#15599a]/25 text-[#15599a]" : "border-white/30 text-white"
              }`}
            >
              {SWITCH_LABEL[lang]}
            </a>
          )}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={MENU_LABEL[lang]}
            className={`flex h-9 w-9 items-center justify-center rounded-lg ${
              scrolled ? "text-[#15599a]" : "text-white"
            }`}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`overflow-hidden bg-white shadow-lg transition-all duration-300 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 py-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-bold text-[#15599a] transition-colors hover:bg-[#f1f6f9]"
            >
              {l.label}
            </a>
          ))}
          <WhatsAppLink
            slug={slug}
            href={whatsappUrl}
            conversion
            className="mt-2 rounded-full bg-[#25D366] px-5 py-3 text-center text-sm font-extrabold text-white shadow"
          >
            {CTA_LABEL[lang]}
          </WhatsAppLink>
        </nav>
      </div>
    </header>
  );
}
