"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * Auto-scrolling team photo row that the visitor can also grab and drag
 * left/right by hand (mouse, touch or trackpad). Dragging pauses the
 * auto-scroll; it resumes a couple seconds after release.
 */
export function TeamMarquee({ team }: { team: { photo: string; name: string }[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const pausedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let raf: number;
    const speed = 0.5;
    function tick() {
      if (el && !pausedRef.current && !draggingRef.current) {
        const half = el.scrollWidth / 2;
        el.scrollLeft += speed;
        if (el.scrollLeft >= half) el.scrollLeft -= half;
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  function scheduleResume() {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => { pausedRef.current = false; }, 1800);
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const el = scrollerRef.current;
    if (!el) return;
    draggingRef.current = true;
    pausedRef.current = true;
    startXRef.current = e.clientX;
    startScrollRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = e.clientX - startXRef.current;
    el.scrollLeft = startScrollRef.current - dx;
  }

  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const el = scrollerRef.current;
    if (el) {
      try { el.releasePointerCapture(e.pointerId); } catch {}
      const half = el.scrollWidth / 2;
      if (half > 0) {
        if (el.scrollLeft < 0) el.scrollLeft += half;
        if (el.scrollLeft >= half) el.scrollLeft -= half;
      }
    }
    scheduleResume();
  }

  return (
    <div
      ref={scrollerRef}
      className="wc-marquee-scroller [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
      dir="ltr"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { if (!draggingRef.current) scheduleResume(); }}
    >
      <div className="flex gap-3 pl-3">
        {[...team, ...team].map((m, i) => (
          <div key={`${m.photo}-${i}`} className="wc-card w-[150px] shrink-0 overflow-hidden rounded-2xl border border-[#e3edf2] bg-white shadow-sm">
            <div className="relative aspect-[3/4] w-full">
              <Image src={m.photo} alt={m.name} fill sizes="150px" className="pointer-events-none object-cover" style={{ objectPosition: "50% 15%" }} draggable={false} />
            </div>
            <p className="px-2 py-2.5 text-center text-[12px] font-bold text-[#15599a]">{m.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
