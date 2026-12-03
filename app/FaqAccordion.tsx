"use client";

import { useState } from "react";

export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-2xl border border-[#e3edf2] bg-white transition-shadow"
            style={{ boxShadow: isOpen ? "0 8px 24px rgba(14,125,143,.12)" : "none" }}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-start"
            >
              <span className="text-[14px] font-extrabold text-[#15599a]">{item.q}</span>
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-300"
                style={{ background: "#0e7d8f", transform: isOpen ? "rotate(45deg)" : "none" }}
              >
                +
              </span>
            </button>
            <div
              className="grid transition-all duration-300 ease-in-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-4 text-[13px] font-medium leading-6 text-neutral-600">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
