import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/project-case-study";
import { projectSlug } from "@/components/site-page";
import { projects } from "@/data/portfolio";

export function generateStaticParams() { return projects.map((project) => ({ slug: projectSlug(project.title) })); }
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => projectSlug(item.title) === slug);
  if (!project) notFound();
  return <ProjectCaseStudy project={project} />;
}
