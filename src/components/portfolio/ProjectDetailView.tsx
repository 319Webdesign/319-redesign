import type { PortfolioProject } from "@/data/projects";
import type { GoogleReview } from "@/lib/google-reviews";
import { ProjectCaseStudyView } from "./ProjectCaseStudyView";

export function ProjectDetailView({
  project,
  reviews = [],
}: {
  project: PortfolioProject;
  reviews?: GoogleReview[];
}) {
  return <ProjectCaseStudyView project={project} reviews={reviews} />;
}