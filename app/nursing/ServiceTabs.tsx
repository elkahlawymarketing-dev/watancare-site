"use client";

import { useState } from "react";

const TEAL = "#0e7d8f";

type Item = { icon: React.ReactNode; title: string };

export function ServiceTabs({
  nursing,
  companion,
}: {
  nursing: Item[];
  companion: Item[];
}) {
  const [tab, setTab] = useState<"nursing" | "companion">("nursing");
  const items = tab === "nursing" ? nursing : companion;

  return (
    <>
      <div className="flex gap-1.5 rounded-2xl bg-[#f1f6f9] p-1.5">
        <button
          type="button"
          onClick={() => setTab("nursing")}
          className="flex-1 rounded-xl px-2 py-2.5 text-[12.5px] font-extrabold transition-colors"
          style={
            tab === "nursing"
              ? { background: "linear-gradient(135deg,#0e7d8f,#15599a)", color: "#fff" }
              : { color: "#15599a" }
          }
        >
          خدماتنا التمريضية
        </button>
        <button
          type="button"
          onClick={() => setTab("companion")}
          className="flex-1 rounded-xl px-2 py-2.5 text-[12.5px] font-extrabold transition-colors"
          style={
            tab === "companion"
              ? { background: "linear-gradient(135deg,#0e7d8f,#15599a)", color: "#fff" }
              : { color: "#15599a" }
          }
        >
          مهام المرافقة الصحية
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {items.map((s, i) => (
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
    </>
  );
}
