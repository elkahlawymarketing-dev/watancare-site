import type { ArticleBlock } from "./data";
import { WhatsAppLink } from "../Track";

function InlineCta({
  category,
  slug,
  whatsappUrl,
}: {
  category: string;
  slug: string;
  whatsappUrl: string;
}) {
  return (
    <div className="not-prose my-8 flex flex-col items-center gap-3 rounded-2xl bg-[#f0f8fa] px-5 py-5 text-center sm:flex-row sm:justify-between sm:text-right">
      <p className="text-[14px] font-bold text-[#15599a]">
        تحتاج إلى {category}؟ تواصل مع وطن كير الآن.
      </p>
      <WhatsAppLink
        slug={slug}
        href={whatsappUrl}
        conversion
        className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-extrabold text-white shadow"
      >
        تواصل واتساب
      </WhatsAppLink>
    </div>
  );
}

export function ArticleBody({
  blocks,
  category,
  slug,
  whatsappUrl,
}: {
  blocks: ArticleBlock[];
  category: string;
  slug: string;
  whatsappUrl: string;
}) {
  let h2Count = 0;

  return (
    <div className="space-y-4 text-[15px] leading-8 text-[#2a3b4d]">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2": {
            h2Count += 1;
            // Every 2nd section, drop a CTA banner before the heading (skipped on the very first section).
            const showCta = h2Count > 1 && (h2Count - 1) % 2 === 0;
            return (
              <div key={i}>
                {showCta && <InlineCta category={category} slug={slug} whatsappUrl={whatsappUrl} />}
                <h2 className="mt-8 text-xl font-extrabold text-[#15599a]">{b.text}</h2>
              </div>
            );
          }
          case "h3":
            return (
              <h3 key={i} className="mt-6 text-lg font-bold text-[#15599a]">
                {b.text}
              </h3>
            );
          case "p":
            return <p key={i}>{b.text}</p>;
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-2 pr-5">
                {b.items.map((it, j) => (
                  <li key={j}>{it}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="list-decimal space-y-2 pr-5">
                {b.items.map((it, j) => (
                  <li key={j}>{it}</li>
                ))}
              </ol>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-r-4 border-[#0e7d8f] bg-[#f0f8fa] px-4 py-3 italic text-[#0e7d8f]"
              >
                {b.text}
              </blockquote>
            );
          case "table":
            return (
              <div key={i} className="-mx-1 overflow-x-auto">
                <table className="w-full min-w-[420px] border-collapse overflow-hidden rounded-xl border border-[#e3edf2] text-sm">
                  <thead>
                    <tr className="bg-[#15599a] text-white">
                      {b.headers.map((h, j) => (
                        <th key={j} className="px-3 py-2.5 text-right font-bold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, ri) => (
                      <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-[#f0f8fa]"}>
                        {row.map((cell, ci) => (
                          <td key={ci} className="border-t border-[#e3edf2] px-3 py-2.5 align-top">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
