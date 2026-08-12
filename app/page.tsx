import Link from "next/link";
import { projects } from "@/lib/projects";

const groups = ["Applied AI", "AI Agent", "Vision + Audio", "Consumer Product"] as const;

export default function Home() {
  return <main>
    <nav className="nav"><Link href="/" className="wordmark"><span>SW</span>SIGNALWORKS</Link><div><a href="#work">Projects</a><a href="#about">About</a><span className="available"><i />Available for work</span></div></nav>
    <header className="home-hero">
      <p>AI PRODUCT LAB · JULIAN BARTLETT</p>
      <h1>Useful ideas,<br/><em>built to move.</em></h1>
      <div className="hero-bottom"><p>Fifteen working product prototypes across applied AI, autonomous agents, vision, audio, and consumer software.</p><a href="#work">Explore the lab <span>↓</span></a></div>
      <div className="signal-art" aria-hidden="true"><i/><i/><i/><b>15</b></div>
    </header>
    <section className="index-strip"><span>15 PROTOTYPES</span><span>4 PRODUCT AREAS</span><span>ZERO PAID KEYS REQUIRED</span><span>BUILT BY JULIAN</span></section>
    <section id="work" className="work-section">
      <div className="section-intro"><p>SELECTED WORK / 2026</p><h2>Products with a point of view.</h2><span>Each experience below is interactive, responsive, and honest about its demonstration data.</span></div>
      {groups.map((group) => <div className="project-group" key={group}><div className="group-title"><span>{String(groups.indexOf(group)+1).padStart(2,"0")}</span><h3>{group}</h3></div><div className="project-grid">{projects.filter(p=>p.category===group).map((project,index)=><Link href={`/projects/${project.slug}`} className="project-card" style={{"--accent":project.accent} as React.CSSProperties} key={project.slug}><div className="card-top"><span className="project-mark">{project.mark}</span><span>0{index+1}</span></div><h4>{project.name}</h4><p>{project.description}</p><div className="tags">{project.tech.slice(0,3).map(t=><span key={t}>{t}</span>)}</div><div className="card-link">Open product <span>↗</span></div></Link>)}</div></div>)}
    </section>
    <section id="about" className="about"><p>THE BUILD SYSTEM</p><h2>One focused lab.<br/>Fifteen distinct workflows.</h2><div><p>Every prototype includes meaningful input, validation, ranked or generated output, responsive design, and clear integration seams for production APIs.</p><p>The hosted build uses curated data adapters where a paid key, private account, upload pipeline, or third-party agreement would otherwise be required.</p></div></section>
    <footer><span>© 2026 Julian Bartlett</span><span>Designed & engineered with intent</span><a href="https://github.com/jdbartlett929/ai-product-lab">GitHub ↗</a></footer>
  </main>;
}
