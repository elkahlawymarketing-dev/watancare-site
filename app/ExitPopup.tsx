"use client";

import { useEffect, useState } from "react";
import { WhatsAppLink, CallLink } from "./Track";

const TEAL = "#0e7d8f";

/**
 * Offer/pricing popup shown on every WatanCare landing page:
 *  • automatically after 5 seconds
 *  • again whenever the visitor presses the browser Back button (kept on-page
 *    via a history trap)
 * Contains a WhatsApp button with a Call button underneath.
 */
export function ExitPopup({
  slug,
  whatsappUrl,
  phone,
  service,
  subtitle = "تواصل معنا الآن واحصل على أفضل العروض والأسعار الخاصة — فريقنا جاهز للرد على استفسارك فوراً.",
}: {
  slug: string;
  whatsappUrl: string;
  phone: string;
  service: string;
  subtitle?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 5000);
    // Back-button trap: push a state so the first Back press stays on the page
    // and opens the popup instead of leaving.
    history.pushState(null, "", location.href);
    const onPop = () => {
      setOpen(true);
      history.pushState(null, "", location.href);
    };
    window.addEventListener("popstate", onPop);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      onClick={() => setOpen(false)}
      dir="rtl"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(6,20,24,.68)",
        backdropFilter: "blur(3px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 18,
        animation: "wcFadeUp .35s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 420,
          background: "#ffffff",
          borderRadius: 22,
          padding: "34px 26px 26px",
          textAlign: "center",
          boxShadow: "0 24px 60px rgba(0,0,0,.4)",
          borderTop: `6px solid ${TEAL}`,
        }}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="إغلاق"
          style={{
            position: "absolute",
            top: 12,
            left: 14,
            width: 32,
            height: 32,
            borderRadius: "50%",
            border: "none",
            background: "#eef2f3",
            color: "#5b6b6e",
            fontSize: 18,
            cursor: "pointer",
            lineHeight: 1,
          }}
        >
          ×
        </button>

        <div
          style={{
            width: 62,
            height: 62,
            margin: "0 auto 14px",
            borderRadius: "50%",
            background: `${TEAL}14`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: TEAL,
          }}
        >
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6" />
            <path d="M4 8l8 5 8-5" />
            <path d="M4 8V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2" />
          </svg>
        </div>

        <h3 style={{ margin: 0, fontSize: 21, fontWeight: 800, color: "#12363d" }}>
          احصل على عروض وأسعار {service}
        </h3>
        <p style={{ margin: "10px 0 22px", fontSize: 14.5, lineHeight: 1.7, color: "#4a5c5f" }}>
          {subtitle}
        </p>

        <WhatsAppLink
          slug={slug}
          href={whatsappUrl}
          conversion
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            width: "100%",
            padding: "14px 18px",
            borderRadius: 14,
            background: "#25D366",
            color: "#fff",
            fontSize: 16.5,
            fontWeight: 800,
            textDecoration: "none",
            boxShadow: "0 8px 20px rgba(37,211,102,.35)",
          }}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.9c0 1.99.6 3.83 1.64 5.38L2 22l4.85-1.7a9.9 9.9 0 0 0 5.19 1.48h.01c5.46 0 9.91-4.45 9.91-9.9C21.96 6.45 17.5 2 12.04 2zm5.8 14.2c-.25.68-1.43 1.3-1.96 1.35-.5.05-1.14.28-3.8-.8-3.2-1.28-5.25-4.6-5.4-4.82-.16-.2-1.3-1.72-1.3-3.28 0-1.56.82-2.33 1.1-2.65.28-.32.62-.4.83-.4h.6c.2 0 .45-.03.7.53.25.6.85 2.06.92 2.2.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.32.38-.45.5-.15.15-.3.3-.13.6.16.3.72 1.18 1.55 1.9 1.06.94 1.96 1.24 2.26 1.4.3.15.47.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.08.13.08.72-.17 1.4z" />
          </svg>
          تواصل عبر واتساب
        </WhatsAppLink>

        <CallLink
          href={`tel:+${phone}`}
          conversion
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            width: "100%",
            marginTop: 12,
            padding: "14px 18px",
            borderRadius: 14,
            background: TEAL,
            color: "#fff",
            fontSize: 16.5,
            fontWeight: 800,
            textDecoration: "none",
            boxShadow: `0 8px 20px ${TEAL}45`,
          }}
        >
          <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
          </svg>
          اتصل الآن
        </CallLink>
      </div>
    </div>
  );
}
