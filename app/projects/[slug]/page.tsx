import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DistinctExperience from "@/components/DistinctExperience";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() { return projects.map(({slug}) => ({slug})); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> { const {slug}=await params; const project=getProject(slug); return { title: project?.name ?? "Project" }; }

export default async function ProjectPage({ params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.findIndex((item)=>item.slug===slug)+1)%projects.length];
  return <DistinctExperience project={project} next={next} />;
}
