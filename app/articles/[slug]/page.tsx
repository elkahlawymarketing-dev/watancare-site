import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WatanCareLogo } from "../../WatanCareLogo";
import { WhatsAppLink } from "../../Track";
import { SITE_URL, SITE_NAME } from "../../lib/seo";
import { getAllSlugs, getArticle, getArticlesSorted } from "../data";
import { ArticleBody } from "../ArticleBody";

const PHONE = "920015981";
const WA_TEXT = encodeURIComponent("السلام عليكم، عندي استفسار بخصوص خدماتكم 🙏");
const WHATSAPP_URL = `https://wa.me/${PHONE}?text=${WA_TEXT}`;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  const url = `${SITE_URL}/articles/${article.slug}`;
  const fullTitle = `${article.title} | ${SITE_NAME}`;
  return {
    title: fullTitle,
    description: article.description,
    alternates: { canonical: url },
    authors: [{ name: article.author }],
    openGraph: {
      title: fullTitle,
      description: article.description,
      url,
      siteName: SITE_NAME,
      locale: "ar_SA",
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      authors: [article.author],
      images: [{ url: article.coverImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: article.description,
      images: [article.coverImage],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const url = `${SITE_URL}/articles/${article.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: [`${SITE_URL}${article.coverImage}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: { "@type": "Organization", name: article.author },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/watancare-logo.jpeg` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    inLanguage: "ar",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "المقالات", item: `${SITE_URL}/articles` },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };

  const faqJsonLd = article.faq && article.faq.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: article.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const related = getArticlesSorted()
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  return (
    <div className="wc-font-ar min-h-screen w-full bg-neutral-50" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2">
            <WatanCareLogo size="sm" />
          </Link>
          <Link
            href="/articles"
            className="rounded-full border border-[#15599a]/25 px-4 py-2 text-sm font-bold text-[#15599a] hover:bg-[#15599a]/5"
          >
            كل المقالات
          </Link>
        </div>
      </header>

      <nav aria-label="breadcrumb" className="mx-auto max-w-3xl px-5 pt-5 text-xs text-[#8ba0b3]">
        <Link href="/" className="hover:text-[#15599a]">الرئيسية</Link>
        <span className="mx-1.5">/</span>
        <Link href="/articles" className="hover:text-[#15599a]">المقالات</Link>
        <span className="mx-1.5">/</span>
        <span className="text-[#5b7185]">{article.title}</span>
      </nav>

      <main className="mx-auto max-w-3xl px-5 pb-16 pt-6">
        <span className="text-xs font-bold text-[#0e7d8f]">{article.category}</span>
        <h1 className="mt-2 text-2xl font-extrabold leading-tight text-[#15599a] sm:text-3xl">
          {article.title}
        </h1>
        <div className="mt-3 flex items-center gap-3 text-xs text-[#8ba0b3]">
          <span>{article.author}</span>
          <span>·</span>
          <time dateTime={article.publishedAt}>
            {new Date(article.publishedAt).toLocaleDateString("ar-SA", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span>·</span>
          <span>{article.readingMinutes} دقائق قراءة</span>
        </div>

        <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-neutral-100">
          <Image src={article.coverImage} alt={article.title} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" priority />
        </div>

        <div className="mt-8">
          <ArticleBody
            blocks={article.body}
            category={article.category}
            slug="watancare-articles"
            whatsappUrl={WHATSAPP_URL}
          />
        </div>

        {article.faq && article.faq.length > 0 && (
          <section className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6">
            <h2 className="text-lg font-extrabold text-[#15599a]">الأسئلة الشائعة</h2>
            <div className="mt-4 space-y-4">
              {article.faq.map((f, i) => (
                <div key={i}>
                  <p className="font-bold text-[#2a3b4d]">{f.q}</p>
                  <p className="mt-1 text-sm leading-6 text-[#5b7185]">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10 rounded-2xl bg-gradient-to-l from-[#0e7d8f] to-[#15599a] p-6 text-center">
          <p className="text-[15px] font-bold text-white">محتاج استشارة سريعة؟ تواصل معنا الآن على واتساب</p>
          <WhatsAppLink
            slug="watancare-articles"
            href={WHATSAPP_URL}
            conversion
            className="mt-4 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-extrabold text-[#15599a] shadow"
          >
            تواصل واتساب
          </WhatsAppLink>
        </div>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-lg font-extrabold text-[#15599a]">مقالات ذات صلة</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {related.map((a) => (
                <Link
                  key={a.slug}
                  href={`/articles/${a.slug}`}
                  className="rounded-xl border border-neutral-200 bg-white p-4 text-sm font-bold text-[#15599a] hover:shadow-sm"
                >
                  {a.title}
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
