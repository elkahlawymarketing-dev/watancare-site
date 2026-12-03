"use client";

import { useEffect } from "react";

const TRACK_URL = "/api/track";

const CONVERSION_ID = "AW-16729893640";
const CONVERSION_LABEL = "_-yTCInoxMQcEIjWt6k-";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function send(slug: string, eventType: "visit" | "whatsapp_click") {
  try {
    const body = JSON.stringify({ slug, event_type: eventType });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(TRACK_URL, new Blob([body], { type: "application/json" }));
    } else {
      fetch(TRACK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
    }
  } catch {
    // tracking must never break the page
  }
}

function fireConversion() {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "conversion", { send_to: `${CONVERSION_ID}/${CONVERSION_LABEL}` });
}

export function TrackVisit({ slug }: { slug: string }) {
  useEffect(() => { send(slug, "visit"); }, [slug]);
  return null;
}

export function trackWhatsAppClick(slug: string) {
  send(slug, "whatsapp_click");
}

export function WhatsAppLink({
  slug,
  href,
  className,
  style,
  conversion = false,
  children,
}: {
  slug: string;
  href: string;
  className?: string;
  style?: React.CSSProperties;
  conversion?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={className}
      style={style}
      onClick={() => {
        send(slug, "whatsapp_click");
        if (conversion) fireConversion();
      }}
    >
      {children}
    </a>
  );
}

export function CallLink({
  href,
  className,
  style,
  conversion = false,
  children,
  ...props
}: {
  href: string;
  className?: string;
  style?: React.CSSProperties;
  conversion?: boolean;
  children: React.ReactNode;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      href={href}
      className={className}
      style={style}
      onClick={() => {
        if (conversion) fireConversion();
      }}
      {...props}
    >
      {children}
    </a>
  );
}
