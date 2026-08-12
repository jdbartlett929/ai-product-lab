import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LabDemo from "@/components/LabDemo";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() { return projects.map(({slug}) => ({slug})); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> { const {slug}=await params; const project=getProject(slug); return { title: project?.name ?? "Project" }; }

export default async function ProjectPage({ params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.findIndex((item)=>item.slug===slug)+1)%projects.length];
  return <main style={{"--accent":project.accent} as React.CSSProperties}>
    <nav className="nav"><Link href="/" className="wordmark"><span>SW</span>SIGNALWORKS</Link><div><Link href="/#work">All projects</Link><span className="available"><i/>Demo online</span></div></nav>
    <header className="project-hero"><div><p>{project.category.toUpperCase()} · PRODUCT {String(projects.findIndex(p=>p.slug===slug)+1).padStart(2,"0")}</p><h1>{project.name}</h1><span>{project.description}</span><div className="tech-row">{project.tech.map(tech=><em key={tech}>{tech}</em>)}</div></div><div className="hero-mark"><span>{project.mark}</span><small>INTERACTIVE PROTOTYPE</small></div></header>
    <section className="stat-strip">{project.stats.map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}<div><strong>LIVE</strong><span>DEMO STATUS</span></div></section>
    <LabDemo project={project}/>
    <section className="architecture"><p>PRODUCTION PATH</p><h2>Designed beyond the mockup.</h2><div className="architecture-flow"><article><span>01</span><h3>Validated input</h3><p>Typed client forms, length bounds, clear feedback, and no sensitive data stored in this demo.</p></article><i>→</i><article><span>02</span><h3>Adapter boundary</h3><p>Curated data today; production APIs, models, or databases can slot behind the same contract.</p></article><i>→</i><article><span>03</span><h3>Useful output</h3><p>Ranked recommendations with reasons, confidence, traceable criteria, and save controls.</p></article></div></section>
    <Link className="next-project" href={`/projects/${next.slug}`}><span>NEXT PROJECT</span><strong>{next.name}</strong><b>↗</b></Link>
    <footer><span>© 2026 Julian Bartlett</span><Link href="/">Signalworks index</Link><a href="https://github.com/jdbartlett929/ai-product-lab">GitHub ↗</a></footer>
  </main>;
}
