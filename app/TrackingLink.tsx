"use client";

import { trackWhatsAppClick } from "./Track";

const CONVERSION_ID = "AW-16729893640";
const CONVERSION_LABEL = "_-yTCInoxMQcEIjWt6k-";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function navigate(href: string, target?: string) {
  if (target === "_blank") {
    window.open(href, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = href;
  }
}

function trackConversion(onDone: () => void) {
  if (typeof window === "undefined" || !window.gtag) {
    onDone();
    return;
  }
  window.gtag("event", "conversion", {
    send_to: `${CONVERSION_ID}/${CONVERSION_LABEL}`,
    event_callback: onDone,
  });
}

export function TrackingLink({
  href,
  children,
  className,
  target,
  trackSlug,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { trackSlug?: string }) {
  return (
    <a
      href={href}
      className={className}
      target={target}
      rel={target === "_blank" ? "noreferrer" : undefined}
      onClick={(e) => {
        if (trackSlug) trackWhatsAppClick(trackSlug);
        e.preventDefault();
        if (!href) return;
        // guard so we never navigate twice (gtag callback + 300ms fallback)
        let done = false;
        const go = () => {
          if (done) return;
          done = true;
          navigate(href, target);
        };
        trackConversion(go);
        setTimeout(go, 300);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
