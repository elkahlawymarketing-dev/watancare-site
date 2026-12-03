import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WatanCareLogo } from "../WatanCareLogo";
import { SITE_URL, SITE_NAME } from "../lib/seo";
import { getArticlesSorted } from "./data";

const PAGE_TITLE = "المقالات | وطن كير";
const PAGE_DESCRIPTION =
  "مقالات ونصائح موثوقة من وطن كير حول التمريض المنزلي، العلاج الطبيعي، المرافقة الصحية، ورعاية كبار السن وذوي الاحتياجات الخاصة في المنزل.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/articles` },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/articles`,
    siteName: SITE_NAME,
    locale: "ar_SA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function ArticlesPage() {
  const articles = getArticlesSorted();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/articles`,
    inLanguage: "ar",
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/articles/${a.slug}`,
        name: a.title,
      })),
    },
  };

  return (
    <div className="wc-font-ar min-h-screen w-full bg-neutral-50" dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2">
            <WatanCareLogo size="sm" />
          </Link>
          <Link
            href="/"
            className="rounded-full border border-[#15599a]/25 px-4 py-2 text-sm font-bold text-[#15599a] hover:bg-[#15599a]/5"
          >
            الرئيسية
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10">
        <h1 className="text-2xl font-extrabold text-[#15599a] sm:text-3xl">المقالات</h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-7 text-[#5b7185]">{PAGE_DESCRIPTION}</p>

        {articles.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-neutral-300 bg-white px-6 py-14 text-center text-[#5b7185]">
            المقالات قريبًا.
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <Link
                key={a.slug}
                href={`/articles/${a.slug}`}
                className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={a.coverImage}
                    alt={a.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-bold text-[#0e7d8f]">{a.category}</span>
                  <h2 className="mt-1.5 text-[17px] font-extrabold leading-snug text-[#15599a]">
                    {a.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#5b7185]">{a.excerpt}</p>
                  <div className="mt-4 flex items-center gap-3 text-xs text-[#8ba0b3]">
                    <time dateTime={a.publishedAt}>
                      {new Date(a.publishedAt).toLocaleDateString("ar-SA", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <span>·</span>
                    <span>{a.readingMinutes} دقائق قراءة</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
