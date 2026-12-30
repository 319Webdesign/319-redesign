import { ArticlePage } from "@/components/ratgeber/ArticlePage";
import {
  getArticleBySlug,
  getArticlePath,
  getPublishedArticles,
  ratgeberPath,
} from "@/data/ratgeber";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  JsonLd,
} from "@/lib/json-ld";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Artikel nicht gefunden", robots: { index: false } };

  const path = article.canonical ?? getArticlePath(article);
  const ogImage = article.image
    ? {
        url: article.image.src,
        width: article.image.width,
        height: article.image.height,
        alt: article.image.alt,
      }
    : DEFAULT_OG_IMAGE;

  return {
    // Der SEO-Titel ist bewusst ohne Markenzusatz formuliert, damit er nicht abgeschnitten wird.
    title: { absolute: article.seoTitle },
    description: article.metaDescription,
    alternates: { canonical: path },
    authors: [{ name: "Maik Schmidt", url: "/uber-mich" }],
    openGraph: {
      title: article.seoTitle,
      description: article.metaDescription,
      type: "article",
      locale: "de_DE",
      url: path,
      siteName: "319Webdesign",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      authors: ["Maik Schmidt"],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.metaDescription,
      images: [ogImage.url],
    },
  };
}

export default async function RatgeberArticleRoute({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const path = getArticlePath(article);

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: article.title,
          description: article.metaDescription,
          path,
          publishedAt: article.publishedAt,
          updatedAt: article.updatedAt,
          image: article.image?.src ?? DEFAULT_OG_IMAGE.url,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Ratgeber", path: ratgeberPath },
          { name: article.title, path },
        ])}
      />
      <JsonLd data={faqJsonLd(article.faq)} />
      <ArticlePage article={article} />
    </>
  );
}
