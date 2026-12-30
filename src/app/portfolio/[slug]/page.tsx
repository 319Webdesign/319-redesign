import { SiteShell } from "@/components/layout/SiteShell";
import { ProjectDetailView } from "@/components/portfolio";
import {
  getListedPortfolioProjects,
  getProjectBySlug,
} from "@/data/projects";
import { getGoogleReviews } from "@/lib/google-reviews";
import { breadcrumbJsonLd, JsonLd } from "@/lib/json-ld";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getListedPortfolioProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Projekt nicht gefunden", robots: { index: false } };
  }

  return {
    title: project.seo.title,
    description: project.seo.description,
    alternates: { canonical: project.href },
    openGraph: {
      ...defaultOpenGraph(
        project.seo.title,
        project.seo.description,
        project.href,
      ),
      images: [{ url: project.image.src, alt: project.image.alt }],
    },
  };
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { reviews } = await getGoogleReviews();

  return (
    <SiteShell>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Startseite", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
          { name: project.shortTitle, path: project.href },
        ])}
      />
      <ProjectDetailView project={project} reviews={reviews} />
    </SiteShell>
  );
}
