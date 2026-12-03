"use client";

import { useState } from "react";

const TEAL = "#0e7d8f";

type Vit = { name: string; tag: string; desc: string };

const VITAMINS: Vit[] = [
  { name: "Power Fly", tag: "Jet Lag", desc: "يقلل أعراض اضطراب الرحلات الطويلة وفروق التوقيت، يحتوي على فيتامينات ومعادن داعمة للطاقة والترطيب، ويخفف الإرهاق والصداع والجفاف." },
  { name: "Mommy Boost", tag: "Motherhood", desc: "لدعم السيدات بعد الولادة أو خلال الرضاعة الطبيعية، يحتوي على فيتامينات ب والحديد والمغنيسيوم، ويدعم الطاقة والمناعة والتعافي بعد الولادة." },
  { name: "Stamina A", tag: "Fatigue", desc: "لعلاج الإرهاق العام والإجهاد المزمن الناتج عن ضغوط العمل أو قلة النوم، يعزز إنتاج الطاقة ويحسن النشاط الذهني والبدني." },
  { name: "Sharp Mind", tag: "Dementia", desc: "لدعم الوظائف الذهنية والتركيز والذاكرة، خاصة لمن يعانون من ضعف الإدراك أو الإجهاد الذهني، يحتوي على مضادات أكسدة وفيتامين ب12." },
  { name: "Detox Fast", tag: "Detoxing & Diet", desc: "لدعم إزالة السموم الطبيعية وتحسين الترطيب أثناء برامج الحمية أو فقدان الوزن، يدعم وظائف الكبد والأيض." },
  { name: "Migrainot", tag: "Migraine", desc: "للمساعدة في تخفيف أعراض الصداع النصفي والإجهاد العصبي المصاحب له، يحتوي على المغنيسيوم وفيتامينات داعمة للأعصاب." },
  { name: "Flu Fighter", tag: "Immune Boost", desc: "لتعزيز المناعة ودعم الجسم أثناء أو بعد نزلات البرد والإنفلونزا، يحتوي على فيتامين C والزنك ومضادات الأكسدة." },
  { name: "New Shape", tag: "Bariatric Surgery", desc: "لدعم المرضى بعد عمليات السمنة أو تكميم المعدة، يعوّض النقص الغذائي ويدعم التعافي بعد الجراحة." },
  { name: "Work Out", tag: "Fitness", desc: "لدعم الأداء الرياضي والتعافي العضلي بعد التمارين المكثفة، يحتوي على أحماض أمينية ومغنيسيوم وفيتامينات." },
  { name: "Slimmer", tag: "Fat Burn", desc: "لدعم برامج إنقاص الوزن وتحفيز عمليات الأيض وحرق الدهون، يُستخدم كعامل مساعد مع النظام الغذائي والرياضة." },
  { name: "Pre-OP", tag: "Pre-operative", desc: "لتحضير الجسم قبل العمليات الجراحية من خلال تحسين الترطيب وتعويض الفيتامينات ودعم المناعة." },
  { name: "Post OP", tag: "Post-operative", desc: "لدعم التعافي بعد العمليات الجراحية وتسريع استعادة النشاط، يدعم التئام الأنسجة والمناعة." },
  { name: "Bounce Back", tag: "Recovery", desc: "لتحسين التعافي بعد الأمراض أو الإجهاد البدني الشديد، يعوّض النقص الغذائي ويساعد على استعادة النشاط." },
  { name: "Happy Juice", tag: "Depression", desc: "لدعم الحالة المزاجية وتقليل الإرهاق العصبي المرتبط بالتوتر أو الاكتئاب الخفيف، يُستخدم كدعم تكميلي وليس بديلًا عن العلاج النفسي." },
  { name: "Energize", tag: "Energy", desc: "لتعزيز الطاقة والنشاط البدني والذهني لمن يعانون من الإرهاق أو ضعف التركيز، مناسب لفترات العمل المجهد أو قلة النوم." },
  { name: "Hairmony", tag: "Hair Growth", desc: "لدعم صحة الشعر وتقليل التساقط الناتج عن نقص الفيتامينات، يحتوي على البيوتين والزنك وفيتامينات داعمة لبصيلات الشعر." },
  { name: "Youth Elixir", tag: "Anti-Aging", desc: "لدعم صحة الجلد وتقليل آثار الإجهاد التأكسدي المرتبط بالتقدم في العمر، يحسّن نضارة البشرة والحيوية العامة." },
  { name: "Super Defense", tag: "Immunity", desc: "لتعزيز الجهاز المناعي وزيادة مقاومة الجسم للإجهاد والعدوى المتكررة، يحتوي على فيتامين C والزنك." },
  { name: "Well & Good", tag: "Zinc / Vit C", desc: "محلول داعم بالزنك وفيتامين C لتقوية المناعة ودعم صحة الجلد والأنسجة وتحسين التئام الجروح." },
  { name: "Zinc Booster", tag: "Zinc Supplement", desc: "لتعويض نقص الزنك ودعم وظائف المناعة والجلد والشعر، يحسّن التئام الجروح ويقوي المناعة الطبيعية." },
  { name: "C-Booster", tag: "Vit C Supplement", desc: "محلول غني بفيتامين C لدعم المناعة ومقاومة الإجهاد التأكسدي وتحسين صحة الجلد وامتصاص الحديد." },
  { name: "Wellness", tag: "General Health", desc: "لدعم الصحة العامة وتعويض الفيتامينات والمعادن الأساسية، يحسّن الطاقة والترطيب والأداء البدني والذهني." },
  { name: "Intimate Infusion", tag: "Sexual Performance", desc: "لدعم الدورة الدموية والطاقة العامة بما قد ينعكس إيجابًا على الأداء الجنسي والحيوية." },
  { name: "Skintastic", tag: "Skin Emollient", desc: "لدعم صحة البشرة وتحسين الترطيب والنضارة، يقلل من علامات الإرهاق والجفاف ويحسّن مظهر البشرة." },
  { name: "Maximzer", tag: "Weight Gain", desc: "لدعم من يعانون من ضعف الشهية أو نقص الوزن، يساعد في بناء الكتلة العضلية وتحسين النشاط البدني." },
  { name: "Max Relax", tag: "Anti Stress", desc: "لتقليل التوتر والإجهاد العصبي وتحسين الاسترخاء العام وجودة النوم، يحتوي على المغنيسيوم وفيتامينات داعمة للجهاز العصبي." },
];

function DetailsPanel({ v }: { v: Vit }) {
  return (
    <div className="col-span-3 -mt-1 rounded-2xl border border-[#cfe0e8] bg-white p-4 shadow-sm">
      <h3 className="text-center text-[15px] font-extrabold text-[#0e7d8f]">{v.name}</h3>
      <p className="mt-0.5 text-center text-[11px] font-bold text-[#15599a]">{v.tag}</p>
      <p className="mt-2.5 text-center text-[12px] font-medium leading-snug text-neutral-600">{v.desc}</p>
    </div>
  );
}

export function VitaminAccordion() {
  const [sel, setSel] = useState<number | null>(null);

  // Index of the last cell in the same 3-col row as the selected one,
  // so the details panel can be injected after that full row.
  const rowEnd =
    sel === null ? -1 : Math.min(Math.floor(sel / 3) * 3 + 2, VITAMINS.length - 1);

  return (
    <div className="mt-4 grid grid-cols-3 gap-2">
      {VITAMINS.map((v, i) => {
        const isSel = sel === i;
        return (
          <FragmentCell
            key={v.name}
            v={v}
            isSel={isSel}
            onClick={() => setSel(isSel ? null : i)}
            injectAfter={i === rowEnd && sel !== null ? VITAMINS[sel] : undefined}
          />
        );
      })}
    </div>
  );
}

function FragmentCell({
  v,
  isSel,
  onClick,
  injectAfter,
}: {
  v: Vit;
  isSel: boolean;
  onClick: () => void;
  injectAfter?: Vit;
}) {
  return (
    <>
      <button
        type="button"
        onClick={onClick}
        aria-pressed={isSel}
        className="flex min-h-[64px] flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-2.5 text-center transition-all"
        style={
          isSel
            ? { background: "linear-gradient(135deg,#0e7d8f,#15599a)", borderColor: "transparent" }
            : { background: "#f1f6f9", borderColor: "#e3edf2" }
        }
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke={isSel ? "#fff" : TEAL} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3c3 4 5.5 7 5.5 10.5a5.5 5.5 0 0 1-11 0C6.5 10 9 7 12 3z" />
        </svg>
        <span className={`text-[10.5px] font-extrabold leading-tight ${isSel ? "text-white" : "text-[#15599a]"}`}>
          {v.name}
        </span>
      </button>
      {injectAfter && <DetailsPanel v={injectAfter} />}
    </>
  );
}
