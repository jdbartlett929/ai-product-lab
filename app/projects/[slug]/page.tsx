import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DistinctExperience from "@/components/DistinctExperience";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() { return projects.map(({slug}) => ({slug})); }
const brandedProjects = new Set([
  "job-search-agent", "github-issue-agent", "personal-mcp-assistant",
  "interview-coach", "concert-finder",
]);

export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project?.name ?? "Project",
    icons: brandedProjects.has(slug)
      ? { icon: `${process.env.NEXT_PUBLIC_LAB_BASE ?? ""}/project-icons/${slug}.png` }
      : undefined,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <DistinctExperience project={project} />;
}
