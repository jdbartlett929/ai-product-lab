"use client";

import Link from "next/link";
import { useState } from "react";

const roles = [
  { company:"Lowe's Tech", title:"Software Engineering Intern", fit:94, due:"AUG 16", stage:"Discovered" },
  { company:"Red Ventures", title:"Product Engineering Intern", fit:91, due:"AUG 18", stage:"Shortlist" },
  { company:"Bank of America", title:"Global Technology Analyst", fit:87, due:"AUG 22", stage:"Applied" },
  { company:"Ally", title:"Software Developer Intern", fit:84, due:"AUG 25", stage:"Discovered" },
];

export default function Jobs() {
  const [filter,setFilter]=useState("All");
  const [shortlist,setShortlist]=useState<number[]>([1]);
  const [scanning,setScanning]=useState(false);
  const shown=roles.filter(role=>filter==="All"||role.stage===filter);
  return <main className="dx dx-jobs"><aside className="jobs-sidebar"><Link href="/">ORBIT</Link><button onClick={()=>{setScanning(true);setTimeout(()=>setScanning(false),900)}}>{scanning?"Scanning 31 roles…":"Run search agent"}</button><nav>{["All","Discovered","Shortlist","Applied"].map(name=><button className={filter===name?"active":""} onClick={()=>setFilter(name)} key={name}>{name}<i>{name==="All"?roles.length:roles.filter(r=>r.stage===name).length}</i></button>)}</nav><div>JB<strong>Julian Bartlett</strong><small>Resume updated today</small></div></aside>
    <section className="jobs-main"><header><div><p>ACTIVE SEARCH / NORTH CAROLINA</p><h1>Your next move,<br />organized.</h1></div><div className="agent-health"><i /><span>AGENT STATUS</span><b>{scanning?"Searching sources":"Monitoring 6 boards"}</b></div></header>
      <section className="jobs-pipeline"><header><h2>{filter} roles</h2><span>Sorted by resume match</span></header>{shown.map((role,index)=><article key={role.company}><span>{role.fit}</span><div><small>{role.company}</small><h3>{role.title}</h3></div><time>{role.due}</time><b>{role.stage}</b><button onClick={()=>setShortlist(items=>items.includes(index)?items.filter(i=>i!==index):[...items,index])}>{shortlist.includes(index)?"★":"☆"}</button></article>)}</section>
      <aside className="jobs-week"><h2>Application week</h2><div><b>MON</b><span>Tailor Lowe&apos;s resume</span><b>WED</b><span>Red Ventures deadline</span><b>FRI</b><span>Interview practice</span></div><p>Agent actions</p><code>resume.read → roles.search<br/>fit.rank → deadline.track</code></aside>
    </section>
  </main>;
}
