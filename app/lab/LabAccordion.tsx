"use client";

import { useState } from "react";

const TEAL = "#0e7d8f";

const TESTS: { title: string; details: string }[] = [
  {
    title: "تحليل فيتامين د",
    details:
      "قياس مستوى فيتامين (د) 25-OH في الدم — مهمّ لصحة العظام والأسنان وتقوية المناعة والوقاية من الإرهاق المزمن. لا يتطلّب صيام · النتيجة خلال 24 ساعة.",
  },
  {
    title: "السكر التراكمي (HbA1c)",
    details:
      "يوضّح متوسّط مستوى السكر في الدم خلال آخر 2–3 أشهر، ويُستخدم لتشخيص ومتابعة مرضى السكري. لا يتطلّب صيام · النتيجة خلال 24 ساعة.",
  },
  {
    title: "وظائف الغدة الدرقية",
    details:
      "فحص الهرمون المحفّز للغدة الدرقية (TSH) لتقييم نشاطها واكتشاف كسل أو فرط نشاط الغدة. لا يتطلّب صيام · النتيجة خلال 24 ساعة.",
  },
  {
    title: "صورة دم كاملة (CBC)",
    details:
      "تقييم شامل لخلايا الدم الحمراء والبيضاء والصفائح الدموية — للكشف عن فقر الدم والالتهابات والعدوى. لا يتطلّب صيام · النتيجة خلال 24 ساعة.",
  },
  {
    title: "وظائف الكبد",
    details:
      "قياس إنزيمات الكبد (ALT و AST) لتقييم صحة الكبد وكفاءته واكتشاف أي خلل مبكرًا. يُفضّل الصيام · النتيجة خلال 24 ساعة.",
  },
  {
    title: "وظائف الكلى",
    details:
      "فحص اليوريا والكرياتينين في الدم لتقييم كفاءة الكلى في تنقية الجسم من الفضلات. يُفضّل الصيام · النتيجة خلال 24 ساعة.",
  },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transition: "transform .25s ease", transform: open ? "rotate(180deg)" : "none" }}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function LabAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mt-4 space-y-2.5">
      {TESTS.map((t, i) => {
        const isOpen = open === i;
        return (
          <div
            key={t.title}
            className="overflow-hidden rounded-2xl border border-[#e3edf2] bg-[#f1f6f9]"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-2 px-4 py-3.5 text-right"
              aria-expanded={isOpen}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ background: TEAL }}
                >
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3c2.5 3.5 5 6.2 5 9a5 5 0 0 1-10 0c0-2.8 2.5-5.5 5-9z" />
                  </svg>
                </span>
                <span className="text-[14px] font-extrabold text-[#15599a]">{t.title}</span>
              </span>
              <span className="shrink-0 text-[#15599a]">
                <Chevron open={isOpen} />
              </span>
            </button>

            <div
              className="grid transition-all duration-300 ease-in-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="px-4 pb-4 text-right text-[12.5px] font-medium leading-6 text-neutral-600">
                  {t.details}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
